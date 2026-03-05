import prisma from "./client";

async function main() {
  await prisma.user.createMany({
    data: [
      { name: "Ifuku", point: 100 },
      { name: "Rara", point: 50 },
      { name: "Kila", point: 30 }
    ]
  });

  console.log("Seed success");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());