import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

export default function Layout({ children }) {
  const [isAuth, setIsAuth] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      const csrfToken = getCookie("csrftoken");

      try {
        const res = await fetch(`${baseUrl}/api/me/`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
        });

        if (res.ok) {
          setIsAuth(true);
        } else {
          setIsAuth(false);
        }
      } catch (err) {
        setIsAuth(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogin = () => {
    navigate("/");
  };

  const handleLogout = async () => {
    const csrfToken = getCookie("csrftoken");

    await fetch(`${baseUrl}/api/logout/`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
    });

    setIsAuth(false);
    navigate("/");
  };

  if (isAuth === null) {
    return <div>Loading...</div>;
  }

  // Page checks
  const isCheckedInPage = location.pathname === "/checked-in-places";
  const isParkingPage = location.pathname === "/parking-spots";

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          alignItems: "center",
        }}
      >
        {isAuth && (
          <>
            {/* Parking Spots (LEFT) */}
            {isParkingPage ? (
              <button onClick={() => navigate("/calendar/")}>
                Calendar
              </button>
            ) : (
              <button onClick={() => navigate("/parking-spots")}>
                Parking Spots
              </button>
            )}

            {/* Checked-in Places (RIGHT) */}
            {isCheckedInPage ? (
              <button onClick={() => navigate("/calendar/")}>
                Calendar
              </button>
            ) : (
              <button onClick={() => navigate("/checked-in-places")}>
                Checked-in Places
              </button>
            )}
          </>
        )}

        {isAuth ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <button onClick={handleLogin}>Login</button>
        )}
      </header>

      <main>{children}</main>
    </div>
  );
}
