import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import PlacePage from "./pages/PlacePage";
import SpotsPage from "./pages/ParkingsPage";
import CheckedInParkingPages from "./pages/checkedInParkingPages";
import Layout from "./components/Layout";
import "./App.css";


function App() {
  return (
    <Router>
      <Routes>
        {/* Main page with login */}
        <Route path="/"element={<AuthPage />} />

        {/* Page with calendar + parking list */}
        <Route
          path="/calendar"
          element={
            <Layout>
              <HomePage />
            </Layout>
            }
        />

        {/* Page for a single parking place */}
        <Route
          path="//places/:id"
          element={
            <Layout>
              <PlacePage />
            </Layout>
            }
        />
        <Route
          path="/checked-in-places"
          element={
            <Layout>
              <CheckedInParkingPages />
            </Layout>
            }
        />
        <Route
          path="/parking-spots"
          element={
            <Layout>
              <SpotsPage />
            </Layout>
            }
        />
      </Routes>
    </Router>
  );
}

export default App;
