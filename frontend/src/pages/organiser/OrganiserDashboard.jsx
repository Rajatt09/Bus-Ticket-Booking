import { useEffect, useState } from "react";
import { getOrganiserTrips, createTrip } from "../../api/trip";
import "./OrganiserDashboard.css";

const OrganiserDashboard = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false); // for mobile modal
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Form state
  const [form, setForm] = useState({
    title: "",
    route: "",
    departureTime: "",
    arrivalTime: "",
    busType: "AC",
    rows: 5,
    cols: 2,
    seats: [],
    seatPricing: {},
    saleStart: "",
    saleEnd: "",
  });

  const [error, setError] = useState("");

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const data = await getOrganiserTrips();
      setTrips(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const generateSeats = () => {
    const newSeats = [];
    const pricing = {};
    for (let r = 1; r <= form.rows; r++) {
      for (let c = 1; c <= 2; c++) {
        // max 2 columns
        const seatId = `${String.fromCharCode(64 + r)}${c}`;
        newSeats.push(seatId);
        pricing[seatId] = 500;
      }
    }
    setForm({ ...form, seats: newSeats, seatPricing: pricing, cols: 2 });
  };

  const handlePriceChange = (seat, value) => {
    setForm({
      ...form,
      seatPricing: { ...form.seatPricing, [seat]: Number(value) },
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createTrip(form);
      fetchTrips();
      setForm({
        title: "",
        route: "",
        departureTime: "",
        arrivalTime: "",
        busType: "AC",
        rows: 5,
        cols: 2,
        seats: [],
        seatPricing: {},
        saleStart: "",
        saleEnd: "",
      });
      if (window.innerWidth < 768) setShowForm(false);
    } catch (err) {
      setError(err.error || "Failed to create trip");
    }
  };

  return (
    <div className="organiser-dashboard-container">
      <div className="trips-section">
        <div className="trips-header">
          <h2>Your Trips</h2>
          <button className="btn-create" onClick={() => setShowForm(true)}>
            + Create Trip
          </button>
        </div>

        {loading ? (
          <p>Loading trips...</p>
        ) : trips.length === 0 ? (
          <p>No trips found. Create one!</p>
        ) : (
          <div className="trip-list">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className={`trip-card ${
                  selectedTrip?.id === trip.id ? "selected" : ""
                }`}
                onClick={() =>
                  setSelectedTrip(selectedTrip?.id === trip.id ? null : trip)
                }
              >
                <h3>{trip.title}</h3>
                <p>
                  <strong>Route:</strong> {trip.route}
                </p>
                <p>
                  <strong>Bus Type:</strong> {trip.busType}
                </p>
                <p>
                  <strong>Departure:</strong>{" "}
                  {new Date(trip.departureTime).toLocaleString()}
                </p>
                <p>
                  <strong>Arrival:</strong>{" "}
                  {new Date(trip.arrivalTime).toLocaleString()}
                </p>
                <p>
                  <strong>Bookings:</strong> {trip.Bookings?.length || 0}
                </p>
                {selectedTrip?.id === trip.id && (
                  <div className="seat-grid">
                    {trip.seatingLayout.seats.map((seat) => (
                      <div key={seat} className="seat available">
                        {seat}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form */}
      <div className={`create-trip-section ${showForm ? "mobile-modal" : ""}`}>
        <h2>Create Trip</h2>
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleInputChange}
            required
          />

          <label>Route</label>
          <input
            type="text"
            name="route"
            value={form.route}
            onChange={handleInputChange}
            required
          />

          <label>Departure Time</label>
          <input
            type="datetime-local"
            name="departureTime"
            value={form.departureTime}
            onChange={handleInputChange}
            required
          />

          <label>Arrival Time</label>
          <input
            type="datetime-local"
            name="arrivalTime"
            value={form.arrivalTime}
            onChange={handleInputChange}
            required
          />

          <label>Bus Type</label>
          <select
            name="busType"
            value={form.busType}
            onChange={handleInputChange}
          >
            <option value="AC">AC</option>
            <option value="Non-AC">Non-AC</option>
          </select>

          <label>Rows</label>
          <input
            type="number"
            name="rows"
            value={form.rows}
            min={1}
            max={15}
            onChange={handleInputChange}
          />

          <button type="button" onClick={generateSeats}>
            Generate Seats
          </button>

          {form.seats.length > 0 && (
            <div className="seat-pricing-grid">
              {form.seats.map((seat) => (
                <div key={seat} className="seat-pricing-item">
                  <label>{seat}</label>
                  <input
                    type="number"
                    value={form.seatPricing[seat]}
                    onChange={(e) => handlePriceChange(seat, e.target.value)}
                  />
                </div>
              ))}
            </div>
          )}

          <label>Sale Start</label>
          <input
            type="datetime-local"
            name="saleStart"
            value={form.saleStart}
            onChange={handleInputChange}
            required
          />

          <label>Sale End</label>
          <input
            type="datetime-local"
            name="saleEnd"
            value={form.saleEnd}
            onChange={handleInputChange}
            required
          />

          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-submit">
            Create Trip
          </button>
        </form>
        <button className="btn-close-mobile" onClick={() => setShowForm(false)}>
          Close
        </button>
      </div>
    </div>
  );
};

export default OrganiserDashboard;
