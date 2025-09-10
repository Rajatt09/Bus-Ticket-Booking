// models/Hold.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import User from "./User.js";
import Seat from "./Seat.js";

const Hold = sequelize.define(
  "Hold",
  {
    expiresAt: { type: DataTypes.DATE, allowNull: false },
  },
  { timestamps: true }
);

// Relations
Hold.belongsTo(User);
User.hasMany(Hold);

Hold.belongsTo(Seat);
Seat.hasMany(Hold);

export default Hold;
