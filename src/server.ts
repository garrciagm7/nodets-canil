import express from "express";
import dotenv from "dotenv";
import mustache from "mustache-express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import mainRoutes from "./routes/index.js";

dotenv.config();

const server = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

server.set("view engine", "mustache");
server.set("views", path.join(__dirname, "views"));
server.engine("mustache", mustache());

server.use(express.static(path.join(__dirname, "../public")));

// Rotas

server.use(mainRoutes)

server.use((req, res) => {
    res.send('page not found :((')
})

server.listen(process.env.PORT);
