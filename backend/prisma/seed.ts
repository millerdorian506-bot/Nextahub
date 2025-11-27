import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@nexahub.store";
  const adminPassword = "AdminPass123!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  let admin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!admin) {
    admin = await prisma.user.create({
      data: {
        id: "admin-1",
        username: "admin",
        email: adminEmail,
        passwordHash,
        role: "ADMIN",
        inviteCode: "ADMIN-INV-" + Date.now()
      }
    });
    await prisma.wallet.create({ data: { userId: admin.id } });
    console.log("Created admin:", adminEmail, adminPassword);
  }

  const inviteCode = "WORKER-INV-001";
  const existingInvite = await prisma.inviteCode.findUnique({ where: { code: inviteCode } });
  if (!existingInvite) {
    await prisma.inviteCode.create({ data: { code: inviteCode } });
    console.log("Created invite code:", inviteCode);
  }

  const sellerEmail = "seller@nexahub.store";
  let seller = await prisma.user.findUnique({ where: { email: sellerEmail } });
  if (!seller) {
    const sellerHash = await bcrypt.hash("sellerpass", 10);
    seller = await prisma.user.create({
      data: {
        username: "seller1",
        email: sellerEmail,
        passwordHash: sellerHash,
        role: "WORKER",
        inviteCode
      }
    });
    await prisma.wallet.create({ data: { userId: seller.id, balance: 1000 } });
  }

  const sampleProduct = await prisma.product.findFirst({ where: { title: "Sample Bulk Item" } });
  if (!sampleProduct) {
    await prisma.product.create({
      data: {
        title: "Sample Bulk Item",
        description: "Test product to show marketplace",
        pricePerUnit: 5.5,
        stockQty: 1000,
        minOrderQty: 10,
        images: [],
        sellerId: seller.id,
        approved: true
      }
    });
    console.log("Created sample product.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
