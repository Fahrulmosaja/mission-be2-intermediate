import express from "express";
import healthCheckRouter from "./routers/healtcheck.route";
import productsRouter from "./routers/products.route";

const app = express();
app.use(express.json());

// Healtcheck
app.use("/api/v1/healthcheck", healthCheckRouter);

// Products
app.use("/api/v1/products", productsRouter);

app.get("/", (req, res) => {
  res.send("success get data");
});

export default app;
