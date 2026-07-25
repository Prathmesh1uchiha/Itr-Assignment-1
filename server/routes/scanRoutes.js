import express from "express";
import { scanURL } from "../controllers/scanController.js";

const router = express.Router();

router.post("/", scanURL);

export default router;