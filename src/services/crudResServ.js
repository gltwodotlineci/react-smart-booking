const baseUrl = import.meta.env.VITE_API_BASE_URL;


function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}


export async function getReservation(placePk, reservationId) {
  const response = await fetch(
    `${baseUrl}/api/parking-places/${placePk}/parking-reservations/${reservationId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch reservation");
  }

  return response.json();
}


export async function createReservation(placePk, data) {
  const csrfToken = getCookie("csrftoken");
  const res = await fetch(
    `${baseUrl}/api/parking-places/${placePk}/parking-reservations/`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify(data),
    }
  );

  const json = await res.json();

  if (!res.ok) {
    console.error("Backend error:", json);
    throw new Error("Failed to create reservation");
  }

  return json;
}

export async function updateReservation(placePk, reservationId, data) {
  const csrfToken = getCookie("csrftoken");
  const response = await fetch(
    `${baseUrl}/api/parking-places/${placePk}/parking-reservations/${reservationId}/`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify(data),
    }
  );

  const json = await response.json();
  console.log("Json Response from update:", json);
  if (!response.ok) {
    console.error("Backend error:", json);
    throw new Error("Failed to update reservation");
  }

  return json;
}

// Delete the reservation
export async function deleteReservation(placePk, reservationId) {
  const csrfToken = getCookie("csrftoken");
  const response = await fetch(
    `${baseUrl}/api/parking-places/${placePk}/parking-reservations/${reservationId}/`,
    {
      method: "DELETE",
      credentials: "include",
      headers: {
        "X-CSRFToken": csrfToken,
      },
    }
  );

  if (!response.ok) {
    const text = await response.text();
    console.error("Backend error on delete:", text);
    throw new Error("Failed to delete reservation");
  }

  return true;
}
