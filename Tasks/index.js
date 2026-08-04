const express = require("express");
const showRoutes = require("./routes/showRoutes");

const app = express();

app.use("/", showRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});