const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Customer name is required"],
            trim: true,
            maxlength: [100, "Name cannot exceed 100 characters"]
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: [150, "Email cannot exceed 150 characters"],
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email address"
            ]
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
            validate: {
                validator: function (value) {
                    const digits = value.replace(/\D/g, "");
                    return digits.length >= 7 && digits.length <= 15;
                },
                message: "Phone number must contain 7 to 15 digits"
            }
        },

        company: {
            type: String,
            trim: true,
            default: "",
            maxlength: [100, "Company cannot exceed 100 characters"]
        },

        address: {
            type: String,
            trim: true,
            default: "",
            maxlength: [250, "Address cannot exceed 250 characters"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Customer", customerSchema);
