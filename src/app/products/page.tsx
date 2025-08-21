import { Container, Input, Select, ProductCard, Button } from "@/components/ui";
import { fetchCategories, fetchProducts } from "@/lib/api";
import Link from "next/link";

function sortProducts<T extends { price: number }>(items: T[], sort: string) {
  if (sort === "price-asc") return [...items].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return [...items].sort((a, b) => b.price - a.price);
  return items;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);

  const q = typeof params.q === "string" ? params.q : "";
  const sort = typeof params.sort === "string" ? params.sort : "";
  const cat = typeof params.category === "string" ? params.category : "";

  const filtered = products.filter((p) => {
    const matchesQ = q ? p.title.toLowerCase().includes(q.toLowerCase()) : true;
    const matchesCat = cat ? p.category === cat : true;
    return matchesQ && matchesCat;
  });

  const sorted = sortProducts(filtered, sort);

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
        <form className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Input
            name="q"
            placeholder="Search by title"
            defaultValue={q}
            className="col-span-2 sm:col-span-2"
          />
          <Select name="category" defaultValue={cat} options={categoryOptions} />
          <Select name="sort" defaultValue={sort} options={sortOptions} />
          <div className="col-span-2 flex gap-2 sm:col-span-1">
            <Button type="submit" className="w-full sm:w-auto">
              Apply
            </Button>
            <Link href="/products" className="w-full sm:w-auto">
              <Button type="button" variant="outline" className="w-full">
                Reset
              </Button>
            </Link>
          </div>
        </form>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {sorted.map((p) => (
            <ProductCard key={p.id} product={p} href={`/products/${p.id}`} />
          ))}
          {sorted.length === 0 && <p className="opacity-70">No products found.</p>}
        </div>
      </div>
    </Container>
  );
}
