import React, { useEffect, useState } from "react";
import "./AuthPage.css";
import ChoosePage from "../components/ChoosePage";
const baseUrl = import.meta.env.VITE_API_BASE_URL;


function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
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
        const response = await fetch("/api/auth/check/", {
          method: "GET",
          credentials: "include",
        });

        const rawText = await response.text();
        console.log("CHECK AUTH RAW RESPONSE:", rawText);

        let data = {};
        try {
          data = rawText ? JSON.parse(rawText) : {};
        } catch (jsonError) {
          console.warn("Check auth JSON parse failed:", jsonError);
        }

        console.log("CHECK AUTH DATA:", data);

        if (response.ok && data.authenticated) {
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

  // Handle login input changes
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle signup input changes
  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  // Login submit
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

      const rawText = await response.text();

      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch (jsonError) {
        console.warn("Login JSON parse failed:", jsonError);
      }

      if (response.ok) {
        console.log("LOGIN SUCCESS:");
        setLoggedIn(true);
      } else {
        console.error("LOGIN FAILED DATA:", data);
        alert(
          data.detail ||
            data.Invalid ||
            data.error ||
            "Erreur login (voir console)"
        );
      }
    } catch (error) {
      console.error("REAL FETCH ERROR:", error);
      alert("Erreur réseau/fetch. Regarde la console (F12).");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/auth/logout/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        credentials: "include",
      });

      const rawText = await response.text();
      console.log("LOGOUT RAW RESPONSE:", rawText);

      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch (jsonError) {
        console.warn("Logout JSON parse failed:", jsonError);
      }

      console.log("LOGOUT DATA:", data);
      setLoggedIn(false);
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Erreur logout.");
    }
  };

  // Signup submit (frontend only for now)
  const handleSignupSubmit = (e) => {
    e.preventDefault();

    if (signupData.password1 !== signupData.password2) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    console.log("Signup data:", signupData);
    alert("Inscription effectuée ! (backend pas encore branché)");
  };

  // If logged in, show ChoosePage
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
