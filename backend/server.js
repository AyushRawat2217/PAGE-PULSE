const express = require("express");
const cors = require("cors");

const auditRoute = require("./routes/audit");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get("/", (req, res) => {
    res.json({
        message: "Page Pulse Backend Running",
        success: true
    });
});

// Register routes
app.use("/api/audit", auditRoute);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});