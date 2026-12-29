import express from "express";
import cors from "cors";

import foodRouter from "./routes/routes.js";

import { connectionToDb } from "./connection/mongoDbConnection.js";

// Server config
const server = express();
const PORT = process.env.PORT;

// Middleware
server.use(express.json());
server.use(cors());

// Connection to database
connectionToDb();

// api endpoints
server.use("/api/", foodRouter);

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
