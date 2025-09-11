import axios from "axios";

export async function holdSeats(tripId, seats) {
  try {
    const res = await axios.post(`/bookings/${tripId}/hold`, { seats });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to hold seats" };
  }
}

// Purchase seats for a trip
export async function purchaseSeats(tripId, seats) {
  try {
    const res = await axios.post(`/bookings/${tripId}/purchase`, { seats });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to purchase seats" };
  }
}

// Get user's bookings
export async function getUserBookings() {
  try {
    const res = await axios.get("/bookings/my-bookings");
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch bookings" };
  }
}