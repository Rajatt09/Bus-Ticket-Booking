// src/pages/organiser/CreateTripModal.jsx
import { useState } from "react";
import { createTrip } from "../../api/trip";
import "./CreateTrip.css";

const CreateTrip = ({ onClose, onTripCreated }) => {
  const [title, setTitle] = useState("");
  const [route, setRoute] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [busType, setBusType] = useState("AC");
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(4);
  const [seats, setSeats] = useState([]);
  const [seatPricing, setSeatPricing] = useState({});
  const [saleStart, setSaleStart] = useState("");
  const [saleEnd, setSaleEnd] = useState("");
  const [error, setError] = useState("");

  const generateSeats = () => {
    const newSeats = [];
    const pricing = {};
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        const seatId = `${String.fromCharCode(64 + r)}${c}`;
        newSeats.push(seatId);
        pricing[seatId] = 500; // default price
      }
    }
    setSeats(newSeats);
    setSeatPricing(pricing);
  };

  const handlePriceChange = (seat, value) => {
    setSeatPricing({ ...seatPricing, [seat]: Number(value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createTrip({
        title,
        route,
        departureTime,
        arrivalTime,
        busType,
        seatingLayout: { rows, cols, seats },
        seatPricing,
        saleStart,
        saleEnd,
      });
      onTripCreated();
      onClose();
    } catch (err) {
      setError(err.error || "Failed to create trip");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Create Trip</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Route"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            required
          />
          <input
            type="datetime-local"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
            required
          />
          <input
            type="datetime-local"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
            required
          />
          <select value={busType} onChange={(e) => setBusType(e.target.value)}>
            <option value="AC">AC</option>
            <option value="Non-AC">Non-AC</option>
          </select>
          <div className="seat-dimensions">
            <input
              type="number"
              placeholder="Rows"
              value={rows}
              onChange={(e) => setRows(+e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Cols"
              value={cols}
              onChange={(e) => setCols(+e.target.value)}
              required
            />
            <button type="button" onClick={generateSeats}>
              Generate Seats
            </button>
          </div>

          <div className="seat-pricing-grid">
            {seats.map((seat) => (
              <div key={seat} className="seat-pricing-item">
                <span>{seat}</span>
                <input
                  type="number"
                  value={seatPricing[seat]}
                  onChange={(e) => handlePriceChange(seat, e.target.value)}
                />
              </div>
            ))}
          </div>

          <input
            type="datetime-local"
            placeholder="Sale Start"
            value={saleStart}
            onChange={(e) => setSaleStart(e.target.value)}
            required
          />
          <input
            type="datetime-local"
            placeholder="Sale End"
            value={saleEnd}
            onChange={(e) => setSaleEnd(e.target.value)}
            required
          />
          <button type="submit">Create Trip</button>
        </form>
        {error && <p className="error">{error}</p>}
        <button className="btn-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default CreateTrip;
