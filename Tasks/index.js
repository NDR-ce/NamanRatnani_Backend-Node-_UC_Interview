require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const showRoutes = require("./routes/showRoutes");
const episodeRoutes = require("./routes/episodeRoutes");

const app = express();

connectDB();

app.use(express.json());

app.use("/", showRoutes);
app.use("/", episodeRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});