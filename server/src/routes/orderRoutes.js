const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// Create new order
router.post("/", async (req, res) => {
  try {
    const { userId, customerName, email, address, city, total, items } = req.body;

    if (!customerName || !email || !address || !city || !total || !items) {
      return res.status(400).json({
        message: "Missing required order fields.",
      });
    }

    const orderNumber = "SC-" + Date.now();

    const order = await prisma.order.create({
      data: {
        userId: userId || null,
        customerName,
        email,
        address,
        city,
        total: Number(total),
        items: JSON.stringify(items),
        orderNumber,
      },
    });

    res.status(201).json({
      message: "Order created successfully.",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({
      message: "Something went wrong while creating the order.",
    });
  }
});

// Get orders by user id
router.get("/user/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    const orders = await prisma.order.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedOrders = orders.map((order) => ({
      ...order,
      items: JSON.parse(order.items),
    }));

    res.json(formattedOrders);
  } catch (error) {
    console.error("Get user orders error:", error);
    res.status(500).json({
      message: "Something went wrong while fetching orders.",
    });
  }
});

module.exports = router;