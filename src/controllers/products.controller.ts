import { Request, Response } from "express";

import prisma from "../utils/prisma";
import ApiResponse from "../utils/ApiResponse";
import productModels from "../models/products.model";

export default {
  async create(req: Request, res: Response) {
    try {
      const product = await productModels.createProduct(req.body);
      ApiResponse.create(res, product, "success create product");
    } catch (error) {
      ApiResponse.errors(res, error, "failed create product");
    }
  },

  async findAll(req: Request, res: Response) {
    try {
      const products = await productModels.findAllProducts();
      ApiResponse.success(res, products, "success get products");
    } catch (error) {
      ApiResponse.errors(res, error, "products not found");
    }
  },

  async findOne(req: Request, res: Response) {
    try {
      const product = await productModels.findProductById(Number(req.params.id));
      if (!product) {
        return ApiResponse.notFound(res, "product not found");
      }
      ApiResponse.success(res, product, "success get product detail");
    } catch (error) {
      ApiResponse.errors(res, error, "products not found");
    }
  },

  async update(req: Request, res: Response) {
    try {
      const product = await productModels.updateProduct(Number(req.params.id), req.body);
      ApiResponse.success(res, product, "success update product");
    } catch (error) {
      ApiResponse.errors(res, error, "failed update product");
    }
  },

  async remove(req: Request, res: Response) {
    try {
      const product = await productModels.deleteProduct(Number(req.params.id));
      ApiResponse.success(res, product, "success delete product");
    } catch (error) {
      ApiResponse.errors(res, error, "failed delete product");
    }
  },
};
