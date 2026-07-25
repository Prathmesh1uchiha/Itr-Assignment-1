import express from "express";
import cors from "cors";

import scanRoutes from "./routes/scanRoutes.js";
import assistantRoutes from "./routes/assistantRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "CyberShield API Running"
    });
});

app.use("/api/scan", scanRoutes);
app.use("/api/assistant", assistantRoutes);
app.use("/api/history", historyRoutes);
export default app;