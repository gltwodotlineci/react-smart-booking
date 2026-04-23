import React, { useEffect, useState } from "react";
import "./AuthPage.css";
import ChoosePage from "../components/ChoosePage";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    email: "",
    username: "",
    password1: "",
    password2: "",
  });

  const [loggedIn, setLoggedIn] = useState(false);

  // Check auth when page loads
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/me/", {
          method: "GET",
          credentials: "include",
        });

        if (response.status === 200) {
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
        }
      } catch (error) {
        console.error("Check auth failed:", error);
        setLoggedIn(false);
      }
    };

    checkAuth();
  }, []);

  // LOGIN INPUT
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // SIGNUP INPUT
  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  // LOGIN
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const csrfToken = getCookie("csrftoken");

    try {
      const response = await fetch(`${baseUrl}/api/auth/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        credentials: "include",
        body: JSON.stringify({
          username: loginData.username,
          password: loginData.password,
        }),
      });

      if (response.ok) {
        setLoggedIn(true);
      } else {
        const data = await response.json().catch(() => ({}));
        alert(data.detail || "Erreur login");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    const csrfToken = getCookie("csrftoken");

    try {
      const response = await fetch(`${baseUrl}/api/auth/logout/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        credentials: "include",
      });

      if (response.ok) {
        setLoggedIn(false);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // SIGNUP (FIXED)
  const handleSignupSubmit = async (e) => {
    e.preventDefault();

    if (signupData.password1 !== signupData.password2) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    const csrfToken = getCookie("csrftoken");

    try {
      const response = await fetch(`${baseUrl}/api/users/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        credentials: "include",
        body: JSON.stringify({
          email: signupData.email,
          username: signupData.username,
          password: signupData.password1,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        console.log("SIGNUP SUCCESS:", data);

        // 🔥 IMPORTANT FIX: go directly to logged-in page
        setLoggedIn(true);

        // reset form
        setSignupData({
          email: "",
          username: "",
          password1: "",
          password2: "",
        });

      } else {
        console.error("SIGNUP FAILED:", data);
        alert(
          data.username ||
          data.email ||
          data.password ||
          data.detail ||
          "Erreur inscription"
        );
      }
    } catch (error) {
      console.error("Signup error:", error);
    }
  };

  // IF LOGGED IN → SHOW APP
  if (loggedIn) {
    return <ChoosePage onLogout={handleLogout} />;
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Bienvenue</h1>
        <p className="auth-subtitle">
          Connecte-toi ou crée un compte pour continuer
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={activeTab === "login" ? "tab active" : "tab"}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>

          <button
            type="button"
            className={activeTab === "signup" ? "tab active" : "tab"}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {activeTab === "login" ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={loginData.username}
                onChange={handleLoginChange}
                placeholder="Entrez votre username"
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Se connecter
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleSignupSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={signupData.email}
                onChange={handleSignupChange}
                placeholder="Entrez votre email"
                required
              />
            </div>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={signupData.username}
                onChange={handleSignupChange}
                placeholder="Choisissez un username"
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                name="password1"
                value={signupData.password1}
                onChange={handleSignupChange}
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirmer le mot de passe</label>
              <input
                type="password"
                name="password2"
                value={signupData.password2}
                onChange={handleSignupChange}
                placeholder="Confirmez votre mot de passe"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Créer un compte
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
