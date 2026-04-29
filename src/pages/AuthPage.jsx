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

  // NEW: error states
  const [loginError, setLoginError] = useState("");
  const [signupError, setSignupError] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/me/", {
          method: "GET",
          credentials: "include",
        });

        setLoggedIn(response.status === 200);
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
    setLoginError("");
  };

  // SIGNUP INPUT
  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
    setSignupError(""); // ✅ clear error while typing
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
        setLoginError("");
      } else {
        const data = await response.json().catch(() => ({}));
        setLoginError(
          data.detail || "Nom d'utilisateur ou mot de passe incorrect"
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Erreur réseau. Réessaie.");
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

  // SIGNUP
  const handleSignupSubmit = async (e) => {
    e.preventDefault();

    if (signupData.password1 !== signupData.password2) {
      setSignupError("Les mots de passe ne correspondent pas.");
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
        setLoggedIn(true);

        setSignupData({
          email: "",
          username: "",
          password1: "",
          password2: "",
        });

        setSignupError("");
      } else {
        setSignupError(
          data.username ||
          data.email ||
          data.password ||
          data.detail ||
          "Erreur inscription"
        );
      }
    } catch (error) {
      console.error("Signup error:", error);
      setSignupError("Erreur réseau. Réessaie.");
    }
  };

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
                required
              />
            </div>

            {/* LOGIN ERROR */}
            {loginError && <p className="error-text">{loginError}</p>}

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
                required
              />
            </div>

            {/* SIGNUP ERROR */}
            {signupError && <p className="error-text">{signupError}</p>}

            <button type="submit" className="submit-btn">
              Créer un compte
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
