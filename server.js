import express from "express";
import cors from "cors";
import { startBot, stopBot, isRunning } from "./bot.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// SERVE I FILE STATICI (HTML, CSS, JS)
app.use(express.static(__dirname));

// API per controllare il bot
let TOKEN = null;

app.post("/start-bot", (req, res) => {
    TOKEN = req.body.token;

    if (!TOKEN) return res.status(400).json({ error: "Token mancante" });

    startBot(TOKEN);
    res.json({ status: "started" });
});

app.post("/stop-bot", (req, res) => {
    stopBot();
    res.json({ status: "stopped" });
});

app.get("/status", (req, res) => {
    res.json({ running: isRunning() });
});

app.listen(3000, () => console.log("🌐 Server attivo su porta 3000"));
