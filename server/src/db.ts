import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const db = new Database(
    path.resolve("database/respawn.db")
);
db.pragma("foregin_keys = ON");

const schema = fs.readFileSync(
    path.resolve("database/schema.sql"),
    "utf-8"
);
db.exec(schema);

const seed = fs.readFileSync(
    path.resolve("database/seed.sql"),
    "utf-8"
);
db.exec(seed);

export default db;