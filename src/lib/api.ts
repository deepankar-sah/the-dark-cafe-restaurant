/**
 * Post table reservation details to the local Next.js API route.
 * Emulates the error structure expected by the form catchment blocks.
 */
export async function createReservation(data: {
  name: string;
  phone: string;
  date: string;
  time: string;
  group_size: number;
  seating: string;
  notes: string;
}): Promise<any> {
  const response = await fetch("/api/reserve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      phone: data.phone,
      date: data.date,
      time: data.time,
      guests: String(data.group_size),
      seating: data.seating,
      requests: data.notes,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    // Emulate standard Axios-like error structure expected by Catch blocks in mockup code
    throw {
      response: {
        data: {
          detail: result.message || "Unable to register reservation details.",
        },
      },
    };
  }

  return {
    name: result.reservation.name,
    phone: result.reservation.phone,
    date: result.reservation.date,
    time: result.reservation.time,
    group_size: Number(result.reservation.guests),
    seating: result.reservation.seating,
    notes: result.reservation.requests,
  };
}
