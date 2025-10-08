import { Router } from "express";
import productsController from "../controllers/products.controller";

const router = Router();

router.post("/", productsController.create);
router.get("/", productsController.findAll);
router.get("/:id", productsController.findOne);
router.put("/:id", productsController.update);
router.delete("/:id", productsController.remove);
export default router;
