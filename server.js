
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        status: "online",
        project: "FIRSWASY",
        message: "FIRSWASY Server Aktif"
    });
});

app.get("/health", (req, res) => {
    res.json({
        success: true,
        status: "healthy"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`FIRSWASY berjalan di port ${PORT}`);
});
