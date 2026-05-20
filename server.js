const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Backend application deployed successfully!");
});

app.get("/api", (req, res) => {
    res.json({
        message: "Hello from backend API",
        status: "success"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
