import { useEffect, useState, useCallback } from "react";
import { getOrganiserTrips, createTrip } from "../../api/trip";
import "./OrganiserDashboard.css";
import Navbar from "../../components/Navbar";

const OrganiserDashboard = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [error, setError] = useState("");

  // Initialize form state once
  const initialFormState = {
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
  };

  const [form, setForm] = useState(initialFormState);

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

  const generateSeats = useCallback(() => {
    const newSeats = [];
    const pricing = {};
    for (let r = 1; r <= form.rows; r++) {
      for (let c = 1; c <= 2; c++) {
        const seatId = `${String.fromCharCode(64 + r)}${c}`;
        newSeats.push(seatId);
        pricing[seatId] = 500;
      }
    }
    setForm((prev) => ({
      ...prev,
      seats: newSeats,
      seatPricing: pricing,
      cols: 2,
    }));
  }, [form.rows]);

  const handlePriceChange = useCallback((seat, value) => {
    setForm((prev) => ({
      ...prev,
      seatPricing: { ...prev.seatPricing, [seat]: Number(value) },
    }));
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "rows" || name === "cols"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        title: form.title,
        route: form.route,
        departureTime: form.departureTime,
        arrivalTime: form.arrivalTime,
        busType: form.busType,
        seatingLayout: {
          rows: form.rows,
          cols: form.cols,
          seats: form.seats,
        },
        seatPricing: form.seatPricing,
        saleStart: form.saleStart,
        saleEnd: form.saleEnd,
      };

      await createTrip(payload);
      fetchTrips();
      setForm(initialFormState);
      setShowForm(false);
    } catch (err) {
      setError(err.error || "Failed to create trip");
    }
  };

  // Get price range for a trip
  const getPriceRange = (seatPricing) => {
    if (!seatPricing || Object.keys(seatPricing).length === 0) return "N/A";

    const prices = Object.values(seatPricing);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    return minPrice === maxPrice
      ? `₹${minPrice}`
      : `₹${minPrice} - ₹${maxPrice}`;
  };

  // Reusable form component
  const TripForm = ({ onClose }) => (
    <form onSubmit={handleSubmit} className="trip-form">
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Route</label>
        <input
          type="text"
          name="route"
          value={form.route}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Departure Time</label>
          <input
            type="datetime-local"
            name="departureTime"
            value={form.departureTime}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Arrival Time</label>
          <input
            type="datetime-local"
            name="arrivalTime"
            value={form.arrivalTime}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Bus Type</label>
          <select
            name="busType"
            value={form.busType}
            onChange={handleInputChange}
          >
            <option value="AC">AC</option>
            <option value="Non-AC">Non-AC</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rows</label>
          <input
            type="number"
            name="rows"
            value={form.rows}
            min={1}
            max={15}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <button type="button" onClick={generateSeats} className="btn-generate">
        Generate Seats
      </button>

      {form.seats.length > 0 && (
        <div className="seat-pricing-section">
          <h4>Seat Pricing</h4>
          <div className="seat-pricing-grid">
            {form.seats.map((seat) => (
              <div key={seat} className="seat-pricing-item">
                <label>{seat}</label>
                <input
                  type="number"
                  value={form.seatPricing[seat] || 0}
                  onChange={(e) => handlePriceChange(seat, e.target.value)}
                  min="0"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label>Sale Start</label>
          <input
            type="datetime-local"
            name="saleStart"
            value={form.saleStart}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Sale End</label>
          <input
            type="datetime-local"
            name="saleEnd"
            value={form.saleEnd}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          Create Trip
        </button>
        {onClose && (
          <button type="button" className="btn-close-mobile" onClick={onClose}>
            Close
          </button>
        )}
      </div>
    </form>
  );

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="organiser-dashboard-container">
        <div className="trips-section">
          <div className="trips-header">
            <h2>Your Trips</h2>
            <button className="btn-create" onClick={() => setShowForm(true)}>
              + Create Trip
            </button>
          </div>

          {loading ? (
            <div className="loading-state">
              <p>Loading trips...</p>
            </div>
          ) : trips.length === 0 ? (
            <div className="empty-state">
              <p>No trips found. Create your first trip!</p>
            </div>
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
                  <div className="trip-card-header">
                    <h3>{trip.title}</h3>
                    <div className="trip-price-range">
                      {getPriceRange(trip.seatPricing)}
                    </div>
                  </div>

                  <div className="trip-details">
                    <div className="trip-detail-item">
                      <strong>Route:</strong> {trip.route}
                    </div>
                    <div className="trip-detail-item">
                      <strong>Bus Type:</strong> {trip.busType}
                    </div>
                    <div className="trip-detail-row">
                      <div className="trip-detail-item">
                        <strong>Departure:</strong>{" "}
                        {new Date(trip.departureTime).toLocaleString()}
                      </div>
                      <div className="trip-detail-item">
                        <strong>Arrival:</strong>{" "}
                        {new Date(trip.arrivalTime).toLocaleString()}
                      </div>
                    </div>
                    <div className="trip-detail-item">
                      <strong>Bookings:</strong> {trip.Bookings?.length || 0}
                    </div>
                  </div>

                  {selectedTrip?.id === trip.id && (
                    <div className="expanded-details">
                      <div className="seat-layout-section">
                        <h4>Seat Layout & Pricing</h4>
                        <div className="seat-grid">
                          {trip.seatingLayout.seats.map((seat) => (
                            <div key={seat} className="seat-item">
                              <div className="seat available">{seat}</div>
                              <div className="seat-price">
                                ₹{trip.seatPricing?.[seat] || 0}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Desktop form */}
        <div className="create-trip-section desktop-form">
          <h2>Create New Trip</h2>
          <TripForm />
        </div>

        {/* Mobile modal form */}
        {showForm && (
          <div className="create-trip-modal">
            <div className="modal-content">
              <div className="modal-header">
                <h2>Create New Trip</h2>
                <button
                  className="modal-close"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>
              <TripForm onClose={() => setShowForm(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganiserDashboard;
