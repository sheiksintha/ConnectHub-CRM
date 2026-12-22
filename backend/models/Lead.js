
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
            trim: true
        },

        source: {
            type: String,
            required: [true, "Lead source is required"],
            enum: ["Website", "LinkedIn", "Referral", "Email", "Other"]
        },

        estimatedValue: {
            type: Number,
            required: [true, "Estimated value is required"],
            min: [0, "Estimated value cannot be negative"]
        },

        status: {
            type: String,
            enum: [
                "New",
                "Contacted",
                "Qualified",
                "Converted",
                "Lost"
            ],
            default: "New"
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Lead", leadSchema);
