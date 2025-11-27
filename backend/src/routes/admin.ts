import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { adminOnly } from "../middleware/adminOnly";
import prisma from "../libs/prisma";
const router = Router();

router.get("/users", authMiddleware, adminOnly, async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

router.get("/deposits", authMiddleware, adminOnly, async (req, res) => {
  const deposits = await prisma.deposit.findMany({ include: { wallet: true } });
  res.json(deposits);
});

router.post("/deposits/:id/approve", authMiddleware, adminOnly, async (req: any, res) => {
  const id = req.params.id;
  const deposit = await prisma.deposit.update({ where: { id }, data: { status: "APPROVED" } });
  // move pending to balance
  const wallet = await prisma.wallet.findUnique({ where: { id: deposit.walletId } });
  if (wallet) {
    await prisma.wallet.update({ where: { id: wallet.id }, data: { balance: { increment: deposit.amount }, pending: { decrement: deposit.amount } } });
  }
  res.json({ ok: true });
});

router.post("/invites", authMiddleware, adminOnly, async (req, res) => {
  const { code } = req.body;
  const invite = await prisma.inviteCode.create({ data: { code } });
  res.json(invite);
});

router.post("/settings/deposit-address", authMiddleware, adminOnly, async (req, res) => {
  const { address } = req.body;
  let settings = await prisma.settings.findUnique({ where: { id: "main" } });
  if (!settings) {
    settings = await prisma.settings.create({ data: { id: "main", depositAddress: address } });
  } else {
    settings = await prisma.settings.update({ where: { id: "main" }, data: { depositAddress: address } });
  }
  res.json(settings);
});

router.get("/settings/deposit-address", authMiddleware, adminOnly, async (req, res) => {
  const settings = await prisma.settings.findUnique({ where: { id: "main" } });
  res.json(settings);
});

export default router;
