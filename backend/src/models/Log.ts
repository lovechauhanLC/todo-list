import mongoose, { Document, Schema } from "mongoose";

export interface ILog extends Document {
  level: "error" | "info";
  message: string;
  stack?: string;
  method?: string;
  route?: string;
  statusCode?: number;
}

const logSchema = new Schema<ILog>(
  {
    level: { type: String, enum: ["error", "info"], default: "error" },
    message: { type: String, required: true },
    stack: { type: String },
    method: { type: String },
    route: { type: String },
    statusCode: { type: Number }
  },
  { timestamps: true }
);

export const LogModel = mongoose.model<ILog>("Log", logSchema);
