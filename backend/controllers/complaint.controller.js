const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

const formatValidationError = (error) => {
  if (error.name === "ValidationError") {
    return Object.values(error.errors)
      .map((err) => err.message)
      .join(", ");
  }
  return error.message;
};

// POST /api/complaints - Submit a new complaint
exports.createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    // Initial status is always enforced as Pending for new complaints
    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: "Pending",
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(400).json({ message: formatValidationError(error) });
  }
};

// GET /api/complaints - Get all complaints (with optional query filters)
exports.getComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      const escaped = rollNumber.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.rollNumber = { $regex: escaped, $options: "i" };
    }
    if (category && category.trim()) {
      filter.category = category.trim();
    }
    if (status && status.trim()) {
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/complaints/:id - Get complaint details
exports.getComplaint = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/complaints/:id - Update complaint details/status
exports.updateComplaint = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const allowedFields = [
      "studentName",
      "rollNumber",
      "email",
      "category",
      "location",
      "description",
      "status",
    ];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided for update" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      updates,
      { returnDocument: "after", runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    res.status(400).json({ message: formatValidationError(error) });
  }
};

// DELETE /api/complaints/:id - Delete a complaint
exports.deleteComplaint = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({
      message: "Complaint deleted successfully",
      id: complaint._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
