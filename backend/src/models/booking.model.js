// models/Booking.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import User from "./User.js";
import BusTrip from "./BusTrip.js";
import Seat from "./Seat.js";

const Booking = sequelize.define(
  "Booking",
  {
    totalAmount: { type: DataTypes.FLOAT, allowNull: false },
    paymentStatus: {
      type: DataTypes.ENUM("pending", "completed", "failed"),
      defaultValue: "pending",
    },
    invoiceUrl: { type: DataTypes.STRING }, // PDF invoice URL
  },
  { timestamps: true }
);

// Relations
Booking.belongsTo(User);
User.hasMany(Booking);

Booking.belongsTo(BusTrip);
BusTrip.hasMany(Booking);

Booking.belongsToMany(Seat, { through: "BookingSeats" });
Seat.belongsToMany(Booking, { through: "BookingSeats" });

export default Booking;
