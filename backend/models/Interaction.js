
const mongoose = require("mongoose");

const interactionSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: [true, "Customer is required"]
        },

        type: {
            type: String,
            required: [true, "Interaction type is required"],
            enum: ["Call", "Email", "Meeting"]
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true
        },

        interactionDate: {
            type: Date,
            required: [true, "Interaction date is required"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Interaction", interactionSchema);
