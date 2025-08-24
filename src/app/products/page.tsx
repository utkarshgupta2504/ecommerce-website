import { fetchCategories, fetchProducts } from "@/lib/api";
import ProductsClient from "./client";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  return <ProductsClient products={products} categories={categories} />;
}
