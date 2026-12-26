
import Service from "../models/Service.js";

// @desc   Create a new service
// @route  POST /api/services
export const createService = async (req, res) => {
  try {
    const { name, url, description, environment } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "Service name and URL are required",
      });
    }

    const service = await Service.create({
      name,
      url,
      description,
      environment,
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc   Get all services
// @route  GET /api/services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc   Update a service
// @route  PUT /api/services/:id
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    const status = error.name === "CastError" ? 400 : 500;

    res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc   Delete a service
// @route  DELETE /api/services/:id
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(
      req.params.id
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    const status = error.name === "CastError" ? 400 : 500;

    res.status(status).json({
      success: false,
      message: error.message,
    });
  }
};
