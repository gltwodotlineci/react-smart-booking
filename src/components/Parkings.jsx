import { useEffect, useState } from "react";
import { getParkings } from "../services/parkings";


function ParkingPlaces() {
    const [parkings, setParkings] = useState([]);

    return (
        <div>
            <h1>Parkings</h1>
        </div>
    )
}
