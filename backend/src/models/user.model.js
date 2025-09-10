// models/User.js
import { DataTypes } from "sequelize";
import { sequelize } from "../db/index.js";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";

const User = sequelize.define(
  "User",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    phnumber: { type: DataTypes.STRING, unique: true, allowNull: false },
    avatar: { type: DataTypes.STRING }, // Cloudinary URL
    password: { type: DataTypes.STRING, allowNull: false },
  },
  {
    timestamps: true,
  }
);

// Hooks
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});

User.beforeUpdate(async (user) => {
  if (user.changed("password")) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});

// Methods
User.prototype.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

User.prototype.generateAccessToken = function () {
  return Jwt.sign(
    {
      id: this.id,
      email: this.email,
      phnumber: this.phnumber,
      name: this.name,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );
};

export default User;
