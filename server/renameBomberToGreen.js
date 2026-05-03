const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const updatedProduct = await prisma.product.update({
    where: {
      id: 17,
    },
    data: {
      name: "Green Bomber Jacket",
    },
  });

  console.log("Updated product:");
  console.log(updatedProduct);
}

main()
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });