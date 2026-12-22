const mongoose = require("mongoose");
const Lead = require("../models/Lead");
const Customer = require("../models/Customer");

// CREATE LEAD

exports.createLead = async (req, res) => {
    try {
        const {
            customer,
            title,
            source,
            estimatedValue,
            status,
            notes
        } = req.body;

        if (
            !customer ||
            typeof title !== "string" ||
            !title.trim() ||
            estimatedValue === undefined ||
            estimatedValue === ""
        ) {
            return res.status(400).json({
                success: false,
                message: "Customer, title and estimated value are required."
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

        const validSources = [
            "Website", "LinkedIn", "Referral", "Email", "Other"
        ];

        if (!validSources.includes(source)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead source."
            });
        }

        const validStatuses = [
            "New", "Contacted", "Qualified", "Converted", "Lost"
        ];

        if (status !== undefined && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead status."
            });
        }

        const value = Number(estimatedValue);

        if (!Number.isFinite(value) || value < 0) {
            return res.status(400).json({
                success: false,
                message: "Estimated value must be a valid non-negative number."
            });
        }

        const lead = await Lead.create({
            customer,
            title: title.trim(),
            source,
            estimatedValue: value,
            status,
            notes
        });

        const populatedLead = await Lead.findById(lead._id)
            .populate("customer", "name email phone");

        return res.status(201).json({
            success: true,
            message: "Lead created successfully.",
            data: populatedLead
        });

    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid lead information."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create lead."
        });
    }
};

// GET ALL LEADS
exports.getLeads = async (req, res) => {
    try {
        const { status, source } = req.query;
        const filter = {};

        if (status) filter.status = status;
        if (source) filter.source = source;

        const leads = await Lead.find(filter)
            .populate("customer", "name email phone")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: leads.length,
            data: leads
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve leads."
        });
    }
};

// GET LEAD BY ID
exports.getLeadById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const lead = await Lead.findById(req.params.id)
            .populate("customer", "name email phone");

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: lead
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve lead."
        });
    }
};

// UPDATE LEAD

exports.updateLead = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const allowedFields = [
            "customer",
            "title",
            "source",
            "estimatedValue",
            "status",
            "notes"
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

        if (updateData.title !== undefined) {
            if (
                typeof updateData.title !== "string" ||
                !updateData.title.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Lead title cannot be empty."
                });
            }

            updateData.title = updateData.title.trim();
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

        if (updateData.estimatedValue !== undefined) {
            if (
                updateData.estimatedValue === "" ||
                updateData.estimatedValue === null
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Estimated value is required."
                });
            }

            const value = Number(updateData.estimatedValue);

            if (!Number.isFinite(value) || value < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Estimated value must be a valid non-negative number."
                });
            }

            updateData.estimatedValue = value;
        }

        const validSources = [
            "Website", "LinkedIn", "Referral", "Email", "Other"
        ];

        if (
            updateData.source !== undefined &&
            !validSources.includes(updateData.source)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead source."
            });
        }

        const validStatuses = [
            "New", "Contacted", "Qualified", "Converted", "Lost"
        ];

        if (
            updateData.status !== undefined &&
            !validStatuses.includes(updateData.status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead status."
            });
        }

        const lead = await Lead.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).populate("customer", "name email phone");

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lead updated successfully.",
            data: lead
        });

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead information."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update lead."
        });
    }
};

// DELETE LEAD
exports.deleteLead = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const lead = await Lead.findByIdAndDelete(req.params.id);

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lead deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to delete lead."
        });
    }
};
