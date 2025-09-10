// models/Notification.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import User from "./User.js";

const Notification = sequelize.define(
  "Notification",
  {
    message: { type: DataTypes.STRING, allowNull: false },
    type: {
      type: DataTypes.ENUM("hold_expiry", "seat_sold", "purchase_success"),
      allowNull: false,
    },
    read: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  { timestamps: true }
);

Notification.belongsTo(User);
User.hasMany(Notification);

export default Notification;
