import express from "express";
import { addProduct, editPoduct } from "../controllers/product.controller.js";
import upload from "../utils/uploadImage.js";
import { verifyToken } from "../utils/token_verify.js";
const router = express.Router();

router.post(
  "/addproduct",
  verifyToken,
  upload.single("product_image"),
  addProduct,
);

router.post(
  "/editproduct/:id",
  verifyToken,
  upload.single("product_image"),
  editPoduct,
);


export default router;
