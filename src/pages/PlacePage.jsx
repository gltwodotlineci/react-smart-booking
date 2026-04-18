import { useParams, useSearchParams } from "react-router-dom";
import PrkPlcDetails from "../components/PrkPlcDetails";

function PlacePage() {
  // Get the parking place ID from the URL
  const { id } = useParams();

  // Get query parameters (?start=...&end=...)
  const [searchParams] = useSearchParams();
  const start = searchParams.get("start");
  const end = searchParams.get("end");

  return (
    <div className="page-container">
      <PrkPlcDetails
        id={id}
        start={start}
        end={end}
      />
    </div>
  );
}

export default PlacePage;
