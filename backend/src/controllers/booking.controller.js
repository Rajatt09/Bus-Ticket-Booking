import { Booking, BusTrip } from "../models/index.js";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL); // Upstash URL

// Hold seats
export const holdSeats = async (req, res) => {
  const { seats } = req.body;
  const tripId = req.params.id;
  const userId = req.user.id;

  try {
    const trip = await BusTrip.findByPk(tripId);
    if (!trip) return res.status(404).json({ error: "Trip not found" });

    // Check availability in Redis
    for (let seat of seats) {
      const key = `trip:${tripId}:seat:${seat}`;
      const exists = await redis.get(key);
      if (exists)
        return res
          .status(400)
          .json({ error: `Seat ${seat} is already held or sold` });
    }

    // Hold seats in Redis with TTL (e.g., 3 min)
    for (let seat of seats) {
      const key = `trip:${tripId}:seat:${seat}`;
      await redis.set(key, JSON.stringify({ userId }), "EX", 180); // 180 sec TTL
    }

    res.json({ message: "Seats held successfully", seats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Purchase seats
export const purchaseSeats = async (req, res) => {
  const { seats } = req.body;
  const tripId = req.params.id;
  const userId = req.user.id;

  try {
    const trip = await BusTrip.findByPk(tripId);
    if (!trip) return res.status(404).json({ error: "Trip not found" });

    // Verify Redis holds
    for (let seat of seats) {
      const key = `trip:${tripId}:seat:${seat}`;
      const hold = await redis.get(key);
      if (!hold || JSON.parse(hold).userId !== userId) {
        return res.status(400).json({ error: `Seat ${seat} not held by you` });
      }
    }

    // Calculate total
    const totalAmount = seats.reduce(
      (sum, seat) => sum + trip.seatPricing[seat],
      0
    );

    // Create booking in DB
    const booking = await Booking.create({
      userId,
      tripId,
      seats,
      totalAmount,
      status: "paid",
    });

    // Remove holds from Redis
    for (let seat of seats) {
      const key = `trip:${tripId}:seat:${seat}`;
      await redis.del(key);
    }

    // TODO: Send email + PDF confirmation

    res.json({ message: "Purchase successful", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
