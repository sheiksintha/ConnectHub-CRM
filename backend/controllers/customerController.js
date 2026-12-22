const mongoose = require("mongoose");
const Customer = require("../models/Customer");

// CREATE CUSTOMER
const createCustomer = async (req, res) => {
    try {
        const { name, email, phone, company, address } = req.body;

        if (!name?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name, email and phone are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingCustomer = await Customer.findOne({
            email: normalizedEmail
        });

        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "Customer with this email already exists."
            });
        }

        const customer = await Customer.create({
            name: name.trim(),
            email: normalizedEmail,
            phone: phone.trim(),
            company: company?.trim() || "",
            address: address?.trim() || ""
        });

        return res.status(201).json({
            success: true,
            message: "Customer created successfully.",
            data: customer
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email address already exists."
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create customer."
        });
    }
};

// GET ALL CUSTOMERS
const getCustomers = async (req, res) => {
    try {
const rawSearch = (req.query.search || "").trim();

const search = rawSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const customers = await Customer.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } }
            ]
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: customers.length,
            data: customers
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve customers."
        });
    }
};

// GET SINGLE CUSTOMER
const getCustomerById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID."
            });
        }

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: customer
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve customer."
        });
    }
};


const updateCustomer = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID."
            });
        }

        // Allow only these customer fields
        const allowedFields = [
            "name",
            "email",
            "phone",
            "company",
            "address"
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                if (typeof req.body[field] !== "string") {
                    return res.status(400).json({
                        success: false,
                        message: `${field} must be a string.`
                    });
                }

                updateData[field] = req.body[field].trim();
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid customer fields provided."
            });
        }

        if (updateData.email !== undefined) {
            updateData.email = updateData.email.toLowerCase();
        }

        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer updated successfully.",
            data: customer
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email address already exists."
            });
        }

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer data."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update customer."
        });
    }
};

// DELETE CUSTOMER
const deleteCustomer = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID."
            });
        }

        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to delete customer."
        });
    }
};

module.exports = {
    createCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};
