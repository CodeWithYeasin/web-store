import mongoose, { Schema, model, models } from "mongoose";
import type { IProduct } from "./Product";

export interface IInventory {
  productId: mongoose.Types.ObjectId;
  initialStock: number;
  currentStock: number;
  preOrderEnabled: boolean;
  lowStockThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

const InventorySchema = new Schema<IInventory>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
      index: true,
    },
    initialStock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    currentStock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    preOrderEnabled: {
      type: Boolean,
      default: false,
    },
    lowStockThreshold: {
      type: Number,
      default: 10,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

InventorySchema.index({ currentStock: 1 });

const Inventory =
  models.Inventory || model<IInventory>("Inventory", InventorySchema);

export default Inventory;