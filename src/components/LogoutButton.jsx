import { useNavigate } from "react-router-dom";
const baseUrl = import.meta.env.VITE_API_BASE_URL;


function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}


const logoutRequest = async () => {
  const csrfToken = getCookie("csrftoken");
  const response = await fetch(`${baseUrl}/api/logout/`,
    {
    method: "POST",
    credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },    
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }

  return response.json();
};

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutRequest();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
