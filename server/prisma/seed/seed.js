const prisma = require("../../src/lib/prisma");

async function main() {
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const category1 = await prisma.category.create({
    data: { name: "T-Shirts" },
  });

  const category2 = await prisma.category.create({
    data: { name: "Trousers" },
  });

  const category3 = await prisma.category.create({
    data: { name: "Jackets" },
  });

  const category4 = await prisma.category.create({
    data: { name: "Shoes" },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Black Oversized T-Shirt",
        description: "Comfortable oversized t-shirt for daily wear.",
        price: 29.99,
        image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category1.id,
      },
      {
        name: "White Basic T-Shirt",
        description: "Simple and clean everyday t-shirt.",
        price: 24.99,
        image: "https://images.pexels.com/photos/769732/pexels-photo-769732.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category1.id,
      },
      {
        name: "Gray Relaxed T-Shirt",
        description: "Relaxed fit t-shirt for casual outfits.",
        price: 27.99,
        image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category1.id,
      },
      {
        name: "Classic Beige Trousers",
        description: "Elegant trousers suitable for many outfits.",
        price: 49.99,
        image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category2.id,
      },
      {
        name: "Slim Fit Black Trousers",
        description: "Modern slim-fit trousers with a classic look.",
        price: 54.99,
        image: "https://images.pexels.com/photos/4066293/pexels-photo-4066293.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category2.id,
      },
      {
        name: "Casual Brown Trousers",
        description: "Versatile brown trousers for daily style.",
        price: 46.99,
        image: "https://images.pexels.com/photos/6785031/pexels-photo-6785031.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category2.id,
      },
      {
        name: "Denim Jacket",
        description: "Stylish denim jacket for cool weather.",
        price: 69.99,
        image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category3.id,
      },
      {
        name: "Black Bomber Jacket",
        description: "Lightweight bomber jacket for streetwear style.",
        price: 79.99,
        image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category3.id,
      },
      {
        name: "Classic Leather Jacket",
        description: "A timeless leather jacket with a bold look.",
        price: 99.99,
        image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category3.id,
      },
      {
        name: "White Sneakers",
        description: "Clean and minimal sneakers for daily wear.",
        price: 59.99,
        image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category4.id,
      },
      {
        name: "Running Shoes",
        description: "Comfortable sports shoes for active days.",
        price: 74.99,
        image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category4.id,
      },
      {
        name: "Black Street Sneakers",
        description: "Modern sneakers with a bold streetwear vibe.",
        price: 64.99,
        image: "https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=600",
        categoryId: category4.id,
      },
    ],
  });

  console.log("Seed data added successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
