import express from 'express';
import fetch from "node-fetch";

const app = express();
const PORT = 5000;

app.get("/api/replays/", async (req, res) => {
    try {
        const response = await fetch("https://wank.wavu.wiki/api/replays/");
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Error while downloading the data"});
    }
});

app.listen(PORT, () => {
    console.log(`Backend working on port ${PORT}`);
});

