import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Users
  await prisma.user.createMany({
    data: [
      { name: "Mhd Nur", email: "ifuku.007@gmail.com"},
      { name: "Rara", email: "rara11213@gmail.com"},
      { name: "Kila", email: "kila2345@gmail.com"},
    ],
  });

  // Products
  await prisma.product.createMany({
    data: [
      { name: "Baju", price: 150000, stock: 15 },
      { name: "Celana", price: 200000, stock: 20 },
      { name: "Sepatu", price: 250000, stock: 10 },
    ],
  });

  // Orders
const products = await prisma.product.findMany()

await prisma.order.createMany({
  data: [
    {
      userId: 1,
      productId: products[0].id,
      quantity: 1,
      total: products[0].price * 1
    },
    {
      userId: 2,
      productId: products[1].id,
      quantity: 2,
      total: products[1].price * 2
    },
    {
      userId: 3,
      productId: products[2].id,
      quantity: 1,
      total: products[2].price * 1
    }
  ]
})
}

main()
  .then(() => console.log("Seed selesai"))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());