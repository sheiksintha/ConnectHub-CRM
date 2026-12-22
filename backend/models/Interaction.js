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
            enum: {
                values: ["Call", "Email", "Meeting"],
                message: "Invalid interaction type"
            }
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            maxlength: [1000, "Description cannot exceed 1000 characters"]
        },

        interactionDate: {
            type: Date,
            required: [true, "Interaction date is required"],
            validate: {
                validator: function (value) {
                    return !Number.isNaN(value.getTime());
                },
                message: "Please provide a valid interaction date"
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Interaction", interactionSchema);
