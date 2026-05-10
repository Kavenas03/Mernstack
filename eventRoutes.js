const express = require("express");

const Event = require("../models/Event");

const router = express.Router();

router.post("/add", async (req, res) => {

    try {

        const {
            title,
            description,
            date,
            time,
            venue,
            capacity
        } = req.body;

        const existingEvent = await Event.findOne({
            date,
            time
        });

        if(existingEvent) {

            return res.status(400).json({
                message: "Time Conflict Detected"
            });

        }

        const event = new Event({

            title,
            description,
            date,
            time,
            venue,
            capacity

        });

        await event.save();

        res.status(201).json({
            message: "Event Added Successfully",
            event
        });

    }

    catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.get("/", async (req, res) => {

    try {

        const events = await Event.find();

        res.status(200).json(events);

    }

    catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.delete("/delete/:id", async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Event Deleted Successfully"
        });

    }

    catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.put("/update/:id", async (req, res) => {

    try {

        const updatedEvent = await Event.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.status(200).json({
            message: "Event Updated Successfully",
            updatedEvent
        });

    }

    catch(error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;