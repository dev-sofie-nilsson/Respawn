import express from "express";
import cors from "cors";
import db from "./db";

import productsRouter from "./routes/products";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/api/products", productsRouter);

app.get("/api/collections", (req, res) => {
    const collections = db.prepare("SELECT * FROM collections").all();
    res.json(collections);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});