
const express = require("express");
const router = express.Router();

const {
    createInteraction,
    getInteractions,
    getInteractionById,
    updateInteraction,
    deleteInteraction
} = require("../controllers/interactionController");

// Create interaction
router.post("/", createInteraction);

// Get all interactions
router.get("/", getInteractions);

// Get interaction by ID
router.get("/:id", getInteractionById);

// Update interaction
router.put("/:id", updateInteraction);

// Delete interaction
router.delete("/:id", deleteInteraction);

module.exports = router;
