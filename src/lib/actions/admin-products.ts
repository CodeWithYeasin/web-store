"use server";

import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Inventory from "@/models/Inventory";

export async function getAllProducts() {
  await dbConnect();
  const products = await Product.find().lean();

  const productIds = products.map((p) => p._id);
  const inventories = await Inventory.find({
    productId: { $in: productIds },
  }).lean();

  const inventoryMap = new Map(
    inventories.map((i) => [i.productId.toString(), i])
  );

  return {
    products: products.map((product) => ({
      ...product,
      _id: product._id.toString(),
      inventory: inventoryMap.get(product._id.toString()),
    })),
  };
}

export async function createProduct(formData: FormData) {
  await dbConnect();

  const product = await Product.create({
    title: formData.get("title"),
    description: formData.get("description"),
    realPrice: Number(formData.get("realPrice")),
    offerPrice: Number(formData.get("offerPrice")),
    category: formData.get("category"),
    images: formData.getAll("images"),
    isFeatured: formData.get("isFeatured") === "on",
  });

  await Inventory.create({
    productId: product._id,
    initialStock: Number(formData.get("initialStock")) || 0,
    currentStock: Number(formData.get("initialStock")) || 0,
    preOrderEnabled: formData.get("preOrderEnabled") === "on",
  });

  return { success: true };
}

export async function updateProduct(id: string, formData: FormData) {
  await dbConnect();

  await Product.findByIdAndUpdate(id, {
    title: formData.get("title"),
    description: formData.get("description"),
    realPrice: Number(formData.get("realPrice")),
    offerPrice: Number(formData.get("offerPrice")),
    category: formData.get("category"),
    images: formData.getAll("images"),
    isFeatured: formData.get("isFeatured") === "on",
  });

  return { success: true };
}

export async function deleteProduct(id: string) {
  await dbConnect();
  await Product.findByIdAndDelete(id);
  await Inventory.deleteOne({ productId: id });
  return { success: true };
}