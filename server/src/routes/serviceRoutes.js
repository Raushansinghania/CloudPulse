
import express from "express";

import {
  createService,
  getServices,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

const router = express.Router();

// Create a service
router.post("/", createService);

// Get all services
router.get("/", getServices);

// Update a service
router.put("/:id", updateService);

// Delete a service
router.delete("/:id", deleteService);

export default router;
