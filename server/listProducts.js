const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    orderBy: {
      id: "asc",
    },
    select: {
      id: true,
      name: true,
      category: {
        select: {
          name: true,
        },
      },
    },
  });

  console.log("PRODUCT LIST:");

  products.forEach((product) => {
    console.log(
      `${product.id}. ${product.name} - ${product.category?.name || "No Category"}`
    );
  });
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
  