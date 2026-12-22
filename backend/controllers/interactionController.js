const mongoose = require("mongoose");
const Interaction = require("../models/Interaction");
const Customer = require("../models/Customer");

// CREATE INTERACTION

exports.createInteraction = async (req, res) => {
    try {
        const { customer, type, description, interactionDate } = req.body;

        if (
            !customer ||
            !type ||
            typeof description !== "string" ||
            !description.trim() ||
            !interactionDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Customer, type, description and date are required."
            });
        }

        if (!mongoose.isValidObjectId(customer)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID."
            });
        }

        const customerExists = await Customer.findById(customer);

        if (!customerExists) {
            return res.status(404).json({
                success: false,
                message: "Selected customer not found."
            });
        }

        const validTypes = ["Call", "Email", "Meeting"];

        if (!validTypes.includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction type."
            });
        }

        const date = new Date(interactionDate);

        if (Number.isNaN(date.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid interaction date."
            });
        }

        const interaction = await Interaction.create({
            customer,
            type,
            description: description.trim(),
            interactionDate: date
        });

        const populatedInteraction = await Interaction.findById(interaction._id)
            .populate("customer", "name email phone");

        return res.status(201).json({
            success: true,
            message: "Interaction created successfully.",
            data: populatedInteraction
        });

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction information."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create interaction."
        });
    }
};

// GET ALL INTERACTIONS
exports.getInteractions = async (req, res) => {
    try {
        const interactions = await Interaction.find()
            .populate("customer", "name email phone")
            .sort({ interactionDate: -1 });

        return res.status(200).json({
            success: true,
            count: interactions.length,
            data: interactions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve interactions."
        });
    }
};

// GET INTERACTION BY ID
exports.getInteractionById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction ID."
            });
        }

        const interaction = await Interaction.findById(req.params.id)
            .populate("customer", "name email phone");

        if (!interaction) {
            return res.status(404).json({
                success: false,
                message: "Interaction not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: interaction
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve interaction."
        });
    }
};

// UPDATE INTERACTION

exports.updateInteraction = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction ID."
            });
        }

        const allowedFields = [
            "customer",
            "type",
            "description",
            "interactionDate"
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update."
            });
        }

        if (updateData.customer !== undefined) {
            if (!mongoose.isValidObjectId(updateData.customer)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid customer ID."
                });
            }

            const customerExists = await Customer.findById(
                updateData.customer
            );

            if (!customerExists) {
                return res.status(404).json({
                    success: false,
                    message: "Selected customer not found."
                });
            }
        }

        if (updateData.type !== undefined) {
            const validTypes = ["Call", "Email", "Meeting"];

            if (!validTypes.includes(updateData.type)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interaction type."
                });
            }
        }

        if (updateData.description !== undefined) {
            if (
                typeof updateData.description !== "string" ||
                !updateData.description.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Description cannot be empty."
                });
            }

            updateData.description = updateData.description.trim();
        }

        if (updateData.interactionDate !== undefined) {
            const date = new Date(updateData.interactionDate);

            if (Number.isNaN(date.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid interaction date."
                });
            }

            updateData.interactionDate = date;
        }

        const interaction = await Interaction.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).populate("customer", "name email phone");

        if (!interaction) {
            return res.status(404).json({
                success: false,
                message: "Interaction not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Interaction updated successfully.",
            data: interaction
        });

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction information."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update interaction."
        });
    }
};


// DELETE INTERACTION
exports.deleteInteraction = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid interaction ID."
            });
        }

        const interaction = await Interaction.findByIdAndDelete(req.params.id);

        if (!interaction) {
            return res.status(404).json({
                success: false,
                message: "Interaction not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Interaction deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to delete interaction."
        });
    }
};
