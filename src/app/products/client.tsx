"use client";
import { useMemo, useState } from "react";
import { Button, Container, Input, ProductCard, Select } from "@/components/ui";
import type { Product } from "@/types/product";

type Filters = {
  q: string;
  category: string;
  sort: "" | "price-asc" | "price-desc";
};

function sortProducts<T extends { price: number }>(items: T[], sort: Filters["sort"]) {
  if (sort === "price-asc") return [...items].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return [...items].sort((a, b) => b.price - a.price);
  return items;
}

export default function ProductsClient({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  // Apply filters immediately on change
  const [filters, setFilters] = useState<Filters>({ q: "", category: "", sort: "" });

  const onReset = () => setFilters({ q: "", category: "", sort: "" });

  const filtered = useMemo(() => {
    const { q, category, sort } = filters;
    const byText = (p: Product) => (q ? p.title.toLowerCase().includes(q.toLowerCase()) : true);
    const byCat = (p: Product) => (category ? p.category === category : true);
    const base = products.filter((p) => byText(p) && byCat(p));
    return sortProducts(base, sort);
  }, [filters, products]);

  const sortOptions = [
    { label: "Default", value: "" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ];
  const categoryOptions = [
    { label: "All categories", value: "" },
    ...categories.map((c) => ({ label: c, value: c })),
  ];

  return (
    <Container>
      <div className="space-y-4 py-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Input
            name="q"
            placeholder="Search by title"
            value={filters.q}
            onChange={(e) => setFilters((s) => ({ ...s, q: e.target.value }))}
            className="col-span-2 sm:col-span-2"
          />
          <Select
            name="category"
            value={filters.category}
            onChange={(e) => setFilters((s) => ({ ...s, category: e.target.value }))}
            options={categoryOptions}
          />
          <Select
            name="sort"
            value={filters.sort}
            onChange={(e) => setFilters((s) => ({ ...s, sort: e.target.value as Filters["sort"] }))}
            options={sortOptions}
          />
          <div className="col-span-2 flex gap-2 sm:col-span-1">
            <Button type="button" variant="outline" onClick={onReset} className="w-full">
              Reset
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} href={`/products/${p.id}`} />
          ))}
          {filtered.length === 0 && <p className="opacity-70">No products found.</p>}
        </div>
      </div>
    </Container>
  );
}
