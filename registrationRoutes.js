const express = require("express");

const Registration = require("../models/Registration");

const router = express.Router();

router.post("/register", async (req, res) => {

    try {

        const {
            userEmail,
            eventId,
            eventTitle
        } = req.body;

        const existingRegistration =
            await Registration.findOne({

                userEmail,
                eventId

            });

        if(existingRegistration) {

            return res.status(400).json({

                message:
                    "Already Registered For This Event"

            });

        }

        const registration =
            new Registration({

                userEmail,
                eventId,
                eventTitle

            });

        await registration.save();

        res.status(201).json({

            message:
                "Event Registration Successful"

        });

    }

    catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

});

module.exports = router;