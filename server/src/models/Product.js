import mongoose from "mongoose";

export const CATEGORIES = ["Fruits", "Vegetables", "Dairy", "Bakery", "Meat", "Drinks", "Snacks", "Household"];
export const UNITS = ["kg", "piece", "pack", "litre"];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required."],
      trim: true,
      maxlength: [60, "Name must be 60 characters or less."],
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      enum: { values: CATEGORIES, message: "Pick a valid category." },
    },
    price: {
      type: Number,
      required: [true, "Price is required."],
      min: [0.01, "Price must be more than 0."],
      max: [10000, "Price is too high."],
    },
    unit: {
      type: String,
      default: "piece",
      enum: { values: UNITS, message: "Pick a valid unit." },
    },
    stock: {
      type: Number,
      required: [true, "Stock is required."],
      min: [0, "Stock can't be negative."],
      validate: { validator: Number.isInteger, message: "Stock must be a whole number." },
    },
    emoji: {
      type: String,
      default: "🛒",
      maxlength: 8,
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Description must be 200 characters or less."],
    },
    // The user who added this product. Only this user may edit or delete it.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
