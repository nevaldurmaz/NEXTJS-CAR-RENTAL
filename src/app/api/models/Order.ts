import mongoose, { Schema } from "mongoose";
import Car from "./Car";

export interface IOrder {
  _id: string;
  product: Schema.Types.ObjectId;
  money_spend: number;
  currency: string;
  type: string;
  email: string; // ✅ eklendi
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    product: { type: Schema.ObjectId, ref: "Car" },
    money_spend: Number,
    currency: { type: String, default: "TRY" },
    type: String,
    email: { type: String, required: true }, // ✅ eklendi
  },
  { timestamps: true }
);

const Order =
  mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);

export default Order;
