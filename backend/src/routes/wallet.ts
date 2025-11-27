import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import prisma from "../libs/prisma";
const router = Router();

router.get("/", authMiddleware, async (req: any, res) => {
  const wallet = await prisma.wallet.findUnique({ where: { userId: req.user.id } });
  res.json(wallet);
});

router.post("/deposit", authMiddleware, async (req: any, res) => {
  const { amount, provider, proofImage } = req.body;
  const wallet = await prisma.wallet.findUnique({ where: { userId: req.user.id } });
  if (!wallet) return res.status(404).json({ message: "Wallet not found" });

  const deposit = await prisma.deposit.create({
    data: { walletId: wallet.id, amount: Number(amount), provider: provider || "crypto", proofImage: proofImage || "" }
  });
  // increase pending
  await prisma.wallet.update({ where: { id: wallet.id }, data: { pending: { increment: Number(amount) } } });
  res.json(deposit);
});

export default router;
