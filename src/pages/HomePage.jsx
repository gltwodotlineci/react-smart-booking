import { useState } from "react";
import Calendar from "../components/Calendar";
import ParkingPlaces from "../components/ParkingPlaces";
import { fetchParkingPlaces } from "../services/parkingService";

function HomePage() {
  const [places, setPlaces] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleFetchPlaces = async (start, end) => {
    try {
      const data = await fetchParkingPlaces(start, end);
      setPlaces(data);
      setStartDate(start);
      setEndDate(end);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <Calendar onCheckAvailability={handleFetchPlaces} />
      <ParkingPlaces 
        places={places} 
        startDate={startDate} 
        endDate={endDate} 
      />
    </div>
  );
}

export default HomePage;
