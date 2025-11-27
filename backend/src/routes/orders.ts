import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import prisma from "../libs/prisma";
const router = Router();

router.post("/", authMiddleware, async (req: any, res) => {
  const { productId, qty } = req.body;
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.approved) return res.status(404).json({ message: "Product not available" });

  if (qty < product.minOrderQty) return res.status(400).json({ message: "Below min order quantity" });
  if (qty > product.stockQty) return res.status(400).json({ message: "Not enough stock" });

  const total = qty * product.pricePerUnit;
  const order = await prisma.order.create({
    data: {
      buyerId: req.user.id,
      sellerId: product.sellerId,
      productId,
      qty: Number(qty),
      totalAmount: total
    }
  });

  await prisma.product.update({ where: { id: productId }, data: { stockQty: product.stockQty - Number(qty) } });

  res.json(order);
});

export default router;
