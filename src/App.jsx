import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import PlacePage from "./pages/PlacePage";
import "./App.css";


function App() {
  return (
    <Router>
      <Routes>
        {/* Main page with login */}
        <Route path="/" element={<AuthPage />} />


        {/* Page with calendar + parking list */}
        <Route path="/calendar" element={<HomePage />} />

        {/* Page for a single parking place */}
        <Route path="/places/:id" element={<PlacePage />} />
      </Routes>
    </Router>
  );
}

export default App;
