const baseUrl = import.meta.env.VITE_API_BASE_URL;

// Fetch all parking places for a date range
export async function fetchParkingPlaces(start, end) {
  // const url = `${baseUrl}/api/parking-places/?start_date=${start}&end_date=${end}`;
  let url = `${baseUrl}/api/parking-places/`;

  if (start && end) {
    url += `?start_date=${start}&end_date=${end}`;
  }
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch parking places");
  }

  return await response.json();
}


// Fetch details for ONE parking place
export async function fetchParkingPlaceDetails(id, start, end) {
  const url = `${baseUrl}/api/parking-places/${id}/?start_date=${start}&end_date=${end}`;
  console.log("URL:::: ", url);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch parking place details");
  }

  return await response.json();
}


// NEW: Fetch reservations for a parking place
export async function fetchParkingReservations(id) {
  const url2 = `${baseUrl}/api/parking-places/${id}/parking-reservations/`;
  // const url2 = `${baseUrl}/api/parking-places/${id}/parking-reservations/?story=actual_future`;

  const response = await fetch(url2);

  if (!response.ok) {
    throw new Error("Failed to fetch parking reservations");
  }

  return await response.json();
}

export function formatDateTime(dateValue){
  const date = new Date(dateValue);

  const datePart = date.toLocaleDateString("fr-FR");
  const timePart = date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${datePart} ${timePart}`;
};
