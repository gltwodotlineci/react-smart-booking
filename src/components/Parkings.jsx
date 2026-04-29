import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchParkingPlaces, fetchParkingPlaceDetails } from "../services/parkingService";
import "./ParkingPlaces.css";

function formatDate(date) {
  const pad = (n) => n.toString().padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function ParkingSpots() {
    const [parkings, setParkings] = useState([]);
    const navigate = useNavigate();
    const now = new Date();

    const createDate = (base, { addDays = 0, hours, minutes, seconds }) => {
        const d = new Date(base);
        d.setDate(d.getDate() + addDays);
        d.setHours(hours, minutes, seconds, 0);
        return formatDate(d);
    };

    const todayString = createDate(now, { hours: 12, minutes: 0, seconds: 0 });
    const tomorrowString = createDate(now, { addDays: 1, hours: 11, minutes: 59, seconds: 0 });

    useEffect(() => {
        const loadParkingPlaces = async () => {
            const places = await fetchParkingPlaces();

            const placesWithAvailability = await Promise.all(
                places.map(async (parking) => {
                    const details = await fetchParkingPlaceDetails(
                        parking.pk,
                        todayString,
                        tomorrowString
                    );

                    return {
                        ...parking,
                        is_available: details?.is_available, // 👈 only keep this
                    };
                })
            );

            setParkings(placesWithAvailability);
        };

        loadParkingPlaces();
    }, []);

    return (
        <div>
            <h3>Parkings For today untill tomorrow</h3>
            <h5> From {todayString} to {tomorrowString}</h5>

            <div className="places-grid">
            {parkings.map((parking) => (
            <div
                className={`place-card ${
                    parking.is_available ? "available" : "not-available"
                }`}
                key={parking.pk}
                onClick={() => {
                    if (!todayString || !tomorrowString) return;

                    navigate(
                        `/places/${parking.pk}?start=${todayString}&end=${tomorrowString}`,
                        {
                            state: {
                                parking,
                                startDate: todayString,
                                endDate: tomorrowString,
                            },
                        }
                    );
                }}
            >
                <p className="place-name">{parking.name}</p>

                <p>
                    {parking.is_available
                    ? "Spot Available For Today"
                    : "Spot Not Available For Today"}
                </p>
                </div>
            ))}
            </div>
        </div>
    );
}

export default ParkingSpots;
