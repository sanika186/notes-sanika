
const http = require("node:http");
const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const server = http.createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    try {
        // GET /notes
        if (req.method === "GET" && req.url === "/notes") {
            const result = await pool.query(
                "SELECT * FROM notes ORDER BY is_pinned DESC, created_at DESC"
            );

            res.writeHead(200);
            return res.end(JSON.stringify(result.rows));
        }

        // POST /notes
        if (req.method === "POST" && req.url === "/notes") {
            let body = "";

            for await (const chunk of req) {
                body += chunk;
            }

            let data;

            try {
                data = JSON.parse(body);
            } catch {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Invalid JSON"
                }));
            }

            const text = typeof data.text === "string"
                ? data.text.trim()
                : "";

            if (!text || text.length > 500) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Text must be between 1 and 500 characters"
                }));
            }

            const result = await pool.query(
                "INSERT INTO notes (text) VALUES ($1) RETURNING *",
                [text]
            );

            res.writeHead(201);
            return res.end(JSON.stringify(result.rows[0]));
        }

        // PATCH /notes/:id/pin
        if (req.method === "PATCH" && /^\/notes\/\d+\/pin$/.test(req.url)) {
            const id = Number(req.url.split("/")[2]);

            if (id <= 0) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Invalid note ID"
                }));
            }

            const result = await pool.query(
                "UPDATE notes SET is_pinned = NOT is_pinned WHERE id = $1 RETURNING *",
                [id]
            );

            if (result.rowCount === 0) {
                res.writeHead(404);
                return res.end(JSON.stringify({
                    error: "Note not found"
                }));
            }

            res.writeHead(200);
            return res.end(JSON.stringify(result.rows[0]));
        }

        // DELETE /notes/:id
        if (req.method === "DELETE" && /^\/notes\/\d+$/.test(req.url)) {
            const id = Number(req.url.split("/")[2]);

            if (id <= 0) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Invalid note ID"
                }));
            }

            const result = await pool.query(
                "DELETE FROM notes WHERE id = $1",
                [id]
            );

            if (result.rowCount === 0) {
                res.writeHead(404);
                return res.end(JSON.stringify({
                    error: "Note not found"
                }));
            }

            res.writeHead(204);
            return res.end();
        }

        res.writeHead(404);
        res.end(JSON.stringify({
            error: "Route not found"
        }));

    } catch (error) {
        console.error(error);

        res.writeHead(500);
        res.end(JSON.stringify({
            error: "Internal server error"
        }));
    }
});

const PORT = 4000;

server.listen(PORT, () => {
    console.log(`Notes API running at http://localhost:${PORT}`);
});
