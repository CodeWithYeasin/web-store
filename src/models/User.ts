import mongoose, { Schema, model, models } from "mongoose";

export interface IUser {
  clerkId: string;
  name: string;
  email: string;
  phone?: string;
  role: "ADMIN" | "CUSTOMER";
  provider?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
    },
    role: {
      type: String,
      enum: ["ADMIN", "CUSTOMER"],
      default: "CUSTOMER",
    },
    provider: {
      type: String,
      enum: ["google", "facebook", "instagram", "whatsapp", "email"],
    },
    avatar: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const User = models.User || model<IUser>("User", UserSchema);

export default User;