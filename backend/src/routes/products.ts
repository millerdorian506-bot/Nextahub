import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import prisma from "../libs/prisma";
const router = Router();

router.get("/", async (req, res) => {
  const products = await prisma.product.findMany({ where: { approved: true } });
  res.json(products);
});

router.post("/", authMiddleware, async (req: any, res) => {
  const { title, description, pricePerUnit, stockQty, minOrderQty, images } = req.body;
  const product = await prisma.product.create({
    data: {
      title,
      description,
      pricePerUnit: Number(pricePerUnit),
      stockQty: Number(stockQty),
      minOrderQty: Number(minOrderQty),
      images: images || [],
      sellerId: req.user.id,
      approved: false
    }
  });
  res.json(product);
});

export default router;
