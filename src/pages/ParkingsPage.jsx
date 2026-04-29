import { useParams, useSearchParams } from "react-router-dom";
import ParkingsSpots from "../components/Parkings";


function SpotsPage() {
  return (
    <div className="page-container">
      <ParkingsSpots />
    </div>
  );
}

export default SpotsPage;
