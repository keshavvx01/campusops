import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import routes from "./routes";
import notFound from "./common/middlewares/notFound";
import errorHandler from "./common/middlewares/errorHandler";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());

app.get("/api/v1/health", (_req, res) => {
  res.json({
    success: true,
    message: "CampusOps API Running",
  });
});

app.use((req, _res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});
app.use("/api/v1", routes);

app.use(notFound);
app.use(errorHandler);

export default app;