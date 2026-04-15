import mongoose, { Schema, model, models } from "mongoose";

export interface IProduct {
  title: string;
  description: string;
  realPrice: number;
  offerPrice: number;
  category: string;
  images: string[];
  isFeatured?: boolean;
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    realPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    offerPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    images: [
      {
        type: String,
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

ProductSchema.index({ title: "text", description: "text" });

const Product = models.Product || model<IProduct>("Product", ProductSchema);

export default Product;