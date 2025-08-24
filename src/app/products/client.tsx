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
  // Draft vs applied filters to enable an explicit "Apply" interaction
  const [draft, setDraft] = useState<Filters>({ q: "", category: "", sort: "" });
  const [applied, setApplied] = useState<Filters>({ q: "", category: "", sort: "" });

  const onApply = () => setApplied(draft);
  const onReset = () => {
    const cleared: Filters = { q: "", category: "", sort: "" };
    setDraft(cleared);
    setApplied(cleared);
  };

  const filtered = useMemo(() => {
    const { q: qApplied, category: catApplied, sort: sortApplied } = applied;
    const byText = (p: Product) =>
      qApplied ? p.title.toLowerCase().includes(qApplied.toLowerCase()) : true;
    const byCat = (p: Product) => (catApplied ? p.category === catApplied : true);
    const base = products.filter((p) => byText(p) && byCat(p));
    return sortProducts(base, sortApplied);
  }, [applied, products]);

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
            value={draft.q}
            onChange={(e) => setDraft((s) => ({ ...s, q: e.target.value }))}
            className="col-span-2 sm:col-span-2"
          />
          <Select
            name="category"
            value={draft.category}
            onChange={(e) => setDraft((s) => ({ ...s, category: e.target.value }))}
            options={categoryOptions}
          />
          <Select
            name="sort"
            value={draft.sort}
            onChange={(e) => setDraft((s) => ({ ...s, sort: e.target.value as Filters["sort"] }))}
            options={sortOptions}
          />
          <div className="col-span-2 flex gap-2 sm:col-span-1">
            <Button type="button" onClick={onApply} className="w-full sm:w-auto">
              Apply
            </Button>
            <Button type="button" variant="outline" onClick={onReset}>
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
