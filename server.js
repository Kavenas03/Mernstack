const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB Connected");

})

.catch((err) => {

    console.log(err);

});

app.get("/", (req, res) => {

    res.send("EventSphere AI Running");

});

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/events",
    require("./routes/eventRoutes")
);

app.use(
    "/api/registrations",
    require("./routes/registrationRoutes")
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server Running On Port ${PORT}`
    );

});