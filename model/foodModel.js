import mongoose, { Schema } from "mongoose";
import { model } from "mongoose";

// Creation of a new food schema
const foodSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: { type: String, required: true },
});

// Creation of food model
const foodModel = mongoose.models.food || model("food", foodSchema);

export default foodModel;
