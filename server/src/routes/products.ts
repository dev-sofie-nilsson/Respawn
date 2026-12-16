import { Router } from "express";
import db from "../db";

const router = Router();

router.get("/", (req, res) => {
    const products = db.prepare(`
        SELECT products.*, collections.name AS collection_name
        FROM products
        JOIN collections ON products.collection_id = collections.id
        ORDER BY products.id DESC 
        `).all();

    res.json(products);
});

router.get("/:slug", (req, res) => {
    const product = db.prepare(`
        SELECT products.*, collections.name AS collection_name
        FROM products
        JOIN collections ON products.collection_id = collections.id
        WHERE products.slug = ?
    `).get(req.params.slug);

    if (!product) {
        return res.status(404).json({ message: "Produkten hittades inte." });
    }

    res.json(product);
});

router.post("/", (req, res) => {
    try {
        const {
            name,
            description,
            imageURL,
            collection_id,
            sku,
            price,
            publish_date
        } = req.body;

        const slug = name
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        const result = db.prepare(`
                INSERT INTO products (
                name, slug, description, imageURL,
                collection_id, sku, price, publish_date
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                `).run(
            name,
            slug,
            description,
            imageURL,
            collection_id,
            sku,
            price,
            publish_date
        );

        res.status(201).json({
            id: Number(result.lastInsertRowid),
            slug
        });

    } catch (error) {
        console.error(error);

        if (
            error instanceof Error &&
            error.message.includes("UNIQUE constraint failed")
        ) {
            return res.status(409).json({
                message: "Produktens namn och SKU måste vara unika."
            });
        }

        res.status(500).json({
            message: "Produkten kunde inte skapas."
        });
    }
});

router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const result = db.prepare(`
        DELETE FROM products 
        WHERE id = ? 
        `).run(id);

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Produkten hittades inte."
            });
        }

        res.sendStatus(204);
});

export default router;