// models/BusTrip.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import User from "./User.js";

const BusTrip = sequelize.define(
  "BusTrip",
  {
    title: { type: DataTypes.STRING, allowNull: false },
    route: { type: DataTypes.STRING, allowNull: false }, // e.g., "CityA → CityB"
    busType: { type: DataTypes.STRING, allowNull: false }, // e.g., "AC Sleeper"
    departureTime: { type: DataTypes.DATE, allowNull: false },
    arrivalTime: { type: DataTypes.DATE, allowNull: false },
    bookingStart: { type: DataTypes.DATE, allowNull: false },
    bookingEnd: { type: DataTypes.DATE, allowNull: false },
  },
  {
    timestamps: true,
  }
);

// Relation: BusTrip belongs to an organizer (User)
BusTrip.belongsTo(User, { as: "organizer", foreignKey: "organizerId" });
User.hasMany(BusTrip, { foreignKey: "organizerId" });

export default BusTrip;
