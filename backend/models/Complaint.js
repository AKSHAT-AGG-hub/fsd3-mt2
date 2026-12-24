const mongoose = require("mongoose");

const ALLOWED_CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const ALLOWED_STATUSES = ["Pending", "In Progress", "Resolved"];

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must be at least 2 characters"],
      maxlength: [100, "Student name must not exceed 100 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      minlength: [2, "Roll number must be at least 2 characters"],
      maxlength: [50, "Roll number must not exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ALLOWED_CATEGORIES,
        message: "Category must be one of: " + ALLOWED_CATEGORIES.join(", "),
      },
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [2, "Location must be at least 2 characters"],
      maxlength: [150, "Location must not exceed 150 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [5, "Description must be at least 5 characters"],
      maxlength: [1000, "Description must not exceed 1000 characters"],
    },
    status: {
      type: String,
      enum: {
        values: ALLOWED_STATUSES,
        message: "Status must be one of: " + ALLOWED_STATUSES.join(", "),
      },
      default: "Pending",
    },
  },
  {
    timestamps: true,
    collection: "complaints",
  }
);

module.exports = mongoose.model("Complaint", complaintSchema);
module.exports.ALLOWED_CATEGORIES = ALLOWED_CATEGORIES;
module.exports.ALLOWED_STATUSES = ALLOWED_STATUSES;
