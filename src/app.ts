import express from "express";
import cors from "cors";
import healthCheckRouter from "./modules/healthcheck/healtcheck.route";
import productsRouter from "./modules/courses/course.routes";

const app = express();
app.use(express.json());
app.use(cors());

// Healtcheck
app.use("/api/v1/healthcheck", healthCheckRouter);

// Products
app.use("/api/v1/courses", productsRouter);

app.get("/", (req, res) => {
  res.send("API is runnding");
});

export default app;
