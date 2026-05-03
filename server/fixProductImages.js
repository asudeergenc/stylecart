const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const updates = [
    {
      id: 10,
      name: "Black Oversized T-Shirt",
      image:
        "https://cdn.wcollection.com.tr/mnresize/1490/1746/8683821271723-01.jpg",
    },
    {
      id: 11,
      name: "White Basic T-Shirt",
      image:
        "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/C83639s6.jpg?im=Resize,width=750",
    },
    {
      id: 12,
      name: "Gray Relaxed T-Shirt",
      image:
        "https://media.gq.com/photos/68a8a9f1f0767d697809bbfb/3:4/w_748%2Cc_limit/2507-GQR-Inlines-Tshirt-Uniqlo-L0659.jpg",
    },
    {
      id: 14,
      name: "Slim Fit Black Trousers",
      image:
        "https://t3.ftcdn.net/jpg/10/16/04/34/360_F_1016043402_o9amb9XQUURtj4G7FyLF0zwxgTB7kao9.jpg",
    },
    {
      id: 16,
      name: "Denim Jacket",
      image:
        "https://knowledgecottonapparel.fr/cdn/shop/files/HANA_Light_Blue_denim_jacket-Jackets-650001-3045_Light_blue.jpg?v=1774423562",
    },
    {
      id: 17,
      name: "Black Bomber Jacket",
      image:
        "https://www.militarysurplus.eu/hpeciai/522b427e2c7ef7c622bad617e9fb0051/eng_pl_Flying-jacket-Green-OD-BASIC-CWU-Mil-Tec-2620_1.jpg",
    },
    {
      id: 18,
      name: "Classic Leather Jacket",
      image:
        "https://hips.hearstapps.com/hmg-prod/images/jacket-66bbb73674c8f.png?crop=0.501xw:1.00xh;0.494xw,0&resize=640:*",
    },
    {
      id: 19,
      name: "White Sneakers",
      image:
        "https://assets.ajio.com/medias/sys_master/root/20240625/kCDJ/667a02521d763220fa15cb00/-473Wx593H-700123670-white-MODEL.jpg",
    },
    {
      id: 20,
      name: "Running Shoes",
      image:
        "https://img.freepik.com/free-photo/fashion-shoes-sneakers_1203-7529.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: 21,
      name: "Black Street Sneakers",
      image:
        "https://images.pexels.com/photos/9992898/pexels-photo-9992898.jpeg?cs=srgb&dl=pexels-elnur-memmednebiyev-125323681-9992898.jpg&fm=jpg",
    },
    {
  id: 15,
  name: "Casual Brown Trousers",
  image:
    "https://campussutra.com/cdn/shop/files/CSMSSTR7729_3_7309aa34-7448-4d15-a366-2899da8a0157.jpg?v=1734420345&width=2000",
    },
  ];

  for (const item of updates) {
    const product = await prisma.product.findUnique({
      where: {
        id: item.id,
      },
    });

    if (!product) {
      console.log(`Product not found: ${item.id} - ${item.name}`);
      continue;
    }

    await prisma.product.update({
      where: {
        id: item.id,
      },
      data: {
        image: item.image,
      },
    });

    console.log(`Updated: ${item.id} - ${item.name}`);
  }

  console.log("Product images updated successfully.");
}

main()
  .catch((error) => {
    console.error("Image update error:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });