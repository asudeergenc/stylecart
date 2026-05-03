const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const tshirtCategory = await prisma.category.findFirst({
    where: {
      name: "T-Shirts",
    },
  });

  if (!tshirtCategory) {
    console.log("T-Shirts category not found.");
    return;
  }

  const newProduct = await prisma.product.create({
    data: {
      name: "Love T-Shirt",
      description:
        "A stylish Love T-Shirt designed for a casual and modern everyday look.",
      price: 29.99,
      image: "/images/love-tshirt.jpg",
      categoryId: tshirtCategory.id,
    },
  });

  console.log("Love T-Shirt added successfully:");
  console.log(newProduct);
}

main()
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });