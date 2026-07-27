import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { getProductsByCategory } from "@/api/products";
import { CATEGORY_BY_SLUG } from "@/lib/constants";

export function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORY_BY_SLUG[slug];
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCategoryProducts() {
      if (!category) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await getProductsByCategory(category.apiCategory);
        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load category");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCategoryProducts();

    return () => {
      cancelled = true;
    };
  }, [category, slug]);

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <ErrorState message="Category not found." />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-6 w-1 rounded-full bg-brand" aria-hidden="true" />
        <h1 className="text-2xl font-bold tracking-tight">{category.label}</h1>
      </div>

      {loading ? <LoadingState count={6} /> : null}
      {error ? <ErrorState message={error} /> : null}
      {!loading && !error ? <ProductGrid products={products} /> : null}
    </div>
  );
}
