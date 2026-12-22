const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: [true, "Customer is required"]
        },

        title: {
            type: String,
            required: [true, "Lead title is required"],
            trim: true,
            maxlength: [150, "Lead title cannot exceed 150 characters"]
        },

        source: {
            type: String,
            required: [true, "Lead source is required"],
            enum: {
                values: ["Website", "LinkedIn", "Referral", "Email", "Other"],
                message: "Invalid lead source"
            }
        },

        estimatedValue: {
            type: Number,
            required: [true, "Estimated value is required"],
            min: [0, "Estimated value cannot be negative"],
            validate: {
                validator: Number.isFinite,
                message: "Estimated value must be a valid number"
            }
        },

        status: {
            type: String,
            enum: {
                values: [
                    "New",
                    "Contacted",
                    "Qualified",
                    "Converted",
                    "Lost"
                ],
                message: "Invalid lead status"
            },
            default: "New"
        },

        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: [1000, "Notes cannot exceed 1000 characters"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Lead", leadSchema);
