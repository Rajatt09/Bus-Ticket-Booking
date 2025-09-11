import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import User from "./user.model.js";

const BusTrip = sequelize.define(
  "BusTrip",
  {
    title: { type: DataTypes.STRING, allowNull: false }, // e.g., "Delhi → Jaipur"
    route: { type: DataTypes.STRING, allowNull: false },
    departureTime: { type: DataTypes.DATE, allowNull: false },
    arrivalTime: { type: DataTypes.DATE, allowNull: false },
    busType: { type: DataTypes.STRING, allowNull: false }, // AC / Non-AC
    seatingLayout: { type: DataTypes.JSON, allowNull: false }, // { rows: 10, cols: 4, seats: ["A1","A2"] }
    seatPricing: { type: DataTypes.JSON, allowNull: false }, // { "A1": 500, "A2": 500 }
    saleStart: { type: DataTypes.DATE, allowNull: false },
    saleEnd: { type: DataTypes.DATE, allowNull: false },
    organizerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: User, key: "sub" },
    },
  },
  { timestamps: true }
);

export default BusTrip;
