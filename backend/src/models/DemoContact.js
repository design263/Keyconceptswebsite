import mongoose from "mongoose";
import { DEMO_PRODUCTS } from "../constants/demoProducts.js";

const demoContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    products: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return (
            Array.isArray(value) &&
            value.length > 0 &&
            value.every((item) => DEMO_PRODUCTS.includes(item))
          );
        },
        message: "Assign at least one valid demo product",
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

demoContactSchema.index({ products: 1, isActive: 1 });

export const DemoContact = mongoose.model("DemoContact", demoContactSchema);
