import { BusTrip, Booking, User } from "../models/index.js";

// Create a new trip
export const createTrip = async (req, res) => {
  try {
    const {
      title,
      route,
      departureTime,
      arrivalTime,
      busType,
      seatingLayout,
      seatPricing,
      saleStart,
      saleEnd,
    } = req.body;

    const trip = await BusTrip.create({
      title,
      route,
      departureTime,
      arrivalTime,
      busType,
      seatingLayout,
      seatPricing,
      saleStart,
      saleEnd,
      organizerId: req.user.id,
    });

    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getOrganiserTrips = async (req, res) => {
  try {
    const organiserId = req.user.id;

    const trips = await BusTrip.findAll({
      where: { organiserId },
      include: [{ model: Booking }],
      order: [["departureTime", "DESC"]],
    });

    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get trip details
export const getTripById = async (req, res) => {
  try {
    const trip = await BusTrip.findByPk(req.params.id);
    if (!trip) return res.status(404).json({ error: "Trip not found" });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all trips
export const getAllTrips = async (req, res) => {
  try {
    const trips = await BusTrip.findAll();
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
