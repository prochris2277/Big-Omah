import { ProductGrid } from "@/components/products/ProductGrid";

export function ProductSection({ title, products }) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="h-6 w-1 rounded-full bg-brand" aria-hidden="true" />
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
