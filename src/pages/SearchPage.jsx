import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { useProducts } from "@/hooks/useProducts";

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const { products, loading, error } = useProducts();

  const results = useMemo(() => {
    if (!query) {
      return [];
    }

    const normalized = query.toLowerCase();

    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized)
    );
  }, [products, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-6 w-1 rounded-full bg-brand" aria-hidden="true" />
        <h1 className="text-2xl font-bold tracking-tight">
          {query ? `Results for "${query}"` : "Search"}
        </h1>
      </div>

      {!query ? (
        <p className="text-muted-foreground">Enter a search term to find products.</p>
      ) : null}

      {query && loading ? <LoadingState count={6} /> : null}
      {query && error ? <ErrorState message={error} /> : null}

      {query && !loading && !error ? (
        <>
          <p className="mb-6 text-sm text-muted-foreground">
            {results.length} product{results.length === 1 ? "" : "s"} found
          </p>
          <ProductGrid products={results} />
        </>
      ) : null}
    </div>
  );
}
