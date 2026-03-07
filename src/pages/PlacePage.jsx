import { useParams, useSearchParams } from "react-router-dom";
import PrkPlcDetails from "../components/PrkPlcDetails";

function PlacePage() {
  // Get the parking place ID from the URL
  const { id } = useParams();

  // Get query parameters (?start=...&end=...)
  const [searchParams] = useSearchParams();
  const start = searchParams.get("start");
  const end = searchParams.get("end");

  // Function that can be passed to the child component
  const onCheckAvailability = (startDate, endDate) => {
    console.log("Checking availability for:", id);
    console.log("Start:", startDate);
    console.log("End:", endDate);

    // You could call an API here if needed
  };

  return (
    <div className="page-container">
      <PrkPlcDetails
        id={id}
        start={start}
        end={end}
        onCheckAvailability={onCheckAvailability}
      />
    </div>
  );
}

export default PlacePage;
