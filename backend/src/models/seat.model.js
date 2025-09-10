// models/Seat.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import BusTrip from "./BusTrip.js";

const Seat = sequelize.define(
  "Seat",
  {
    seatNumber: { type: DataTypes.STRING, allowNull: false }, // e.g., "A1"
    row: { type: DataTypes.STRING },
    status: {
      type: DataTypes.ENUM("available", "held", "sold"),
      defaultValue: "available",
    },
    price: { type: DataTypes.FLOAT, allowNull: false },
    holdExpiresAt: { type: DataTypes.DATE }, // TTL for held seats
  },
  {
    timestamps: true,
  }
);

Seat.belongsTo(BusTrip);
BusTrip.hasMany(Seat);

export default Seat;
