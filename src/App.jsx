import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PlacePage from "./pages/PlacePage";
import "./App.css";


function App() {
  return (
    <Router>
      <Routes>
        {/* Main page with calendar + parking list */}
        <Route path="/" element={<HomePage />} />

        {/* Page for a single parking place */}
        <Route path="/places/:id" element={<PlacePage />} />
      </Routes>
    </Router>
  );
}

export default App;
