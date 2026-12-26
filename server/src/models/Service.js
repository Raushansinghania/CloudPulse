
import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
    },

    url: {
      type: String,
      required: [true, "Service URL is required"],
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    environment: {
      type: String,
      enum: ["Production", "Development", "Staging"],
      default: "Production",
    },

    status: {
      type: String,
      enum: ["Operational", "Down", "Degraded", "Unknown"],
      default: "Unknown",
    },

    responseTime: {
      type: Number,
      default: 0,
    },

    uptimePercentage: {
      type: Number,
      default: 100,
    },

    lastCheckedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Service = mongoose.model("Service", serviceSchema);

export default Service;
