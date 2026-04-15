import dbConnect from "../lib/mongodb";
import User from "../models/User";
import Product from "../models/Product";
import Inventory from "../models/Inventory";

async function seed() {
  console.log("Connecting to database...");
  await dbConnect();

  console.log("Creating first admin user...");
  const admin = await User.create({
    clerkId: "admin_" + Date.now(),
    name: "Super Admin",
    email: "admin@example.com",
    role: "ADMIN",
    provider: "email",
  });
  console.log("Admin created:", admin._id);

  console.log("Creating sample products...");
  const products = await Product.insertMany([
    {
      title: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation",
      realPrice: 299.99,
      offerPrice: 199.99,
      category: "Electronics",
      images: [],
      isFeatured: true,
      isActive: true,
    },
    {
      title: "Smart Watch Pro",
      description: "Advanced smartwatch with health monitoring features",
      realPrice: 449.99,
      offerPrice: 349.99,
      category: "Electronics",
      images: [],
      isFeatured: true,
      isActive: true,
    },
    {
      title: "Designer Leather Bag",
      description: "Genuine leather bag for professionals",
      realPrice: 199.99,
      offerPrice: 149.99,
      category: "Fashion",
      images: [],
      isFeatured: false,
      isActive: true,
    },
    {
      title: "Running Shoes",
      description: "Comfortable running shoes for athletes",
      realPrice: 129.99,
      offerPrice: 89.99,
      category: "Sports",
      images: [],
      isFeatured: true,
      isActive: true,
    },
    {
      title: "Organic Coffee Beans",
      description: "Premium organic coffee beans from Ethiopia",
      realPrice: 24.99,
      offerPrice: 18.99,
      category: "Food",
      images: [],
      isFeatured: false,
      isActive: true,
    },
  ]);
  console.log("Created", products.length, "products");

  console.log("Creating inventory...");
  for (const product of products) {
    await Inventory.create({
      productId: product._id,
      initialStock: Math.floor(Math.random() * 100) + 10,
      currentStock: Math.floor(Math.random() * 100) + 10,
      preOrderEnabled: Math.random() > 0.5,
      lowStockThreshold: 10,
    });
  }
  console.log("Inventory created");

  console.log("Seed completed!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});