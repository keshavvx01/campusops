import express from "express";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";

import { env } from "./config/env";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());

app.get("/api/v1/health", (_, res) => {
  res.json({
    success: true,
    message: "CampusOps API Running",
  });
});

app.listen(env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${env.PORT}`);
});