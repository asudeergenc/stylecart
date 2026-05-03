const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const updatedProduct = await prisma.product.update({
    where: {
      id: 15,
    },
    data: {
      image:
        "https://campussutra.com/cdn/shop/files/CSMSSTR7729_3_7309aa34-7448-4d15-a366-2899da8a0157.jpg?v=1734420345&width=2000",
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