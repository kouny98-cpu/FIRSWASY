
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.use(express.static(__dirname));

app.get("/health", (req, res) => {
    res.json({
        success: true,
        status: "online",
        project: "FIRSWASY"
    });
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("FIRSWASY aktif di port " + PORT);
});
