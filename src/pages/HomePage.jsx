import { HeroBanner } from "@/components/home/HeroBanner";
import { ProductSection } from "@/components/home/ProductSection";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { useProducts } from "@/hooks/useProducts";

function getHomeSections(products) {
  const bestSellers = [...products]
    .sort((a, b) => b.rating.count - a.rating.count)
    .slice(0, 3);

  const newArrivals = [...products].sort((a, b) => b.id - a.id).slice(0, 3);

  const topPicks = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 3);

  return { bestSellers, newArrivals, topPicks };
}

export function HomePage() {
  const { products, loading, error, refetch } = useProducts();

  if (loading) {
    return (
      <div>
        <HeroBanner />
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 lg:px-6">
          <LoadingState count={3} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <HeroBanner />
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
          <ErrorState message={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  const { bestSellers, newArrivals, topPicks } = getHomeSections(products);

  return (
    <div>
      <HeroBanner />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 lg:px-6">
        <ProductSection title="Best sellers" products={bestSellers} />
        <ProductSection title="New Arrivals" products={newArrivals} />
        <ProductSection title="Top picks" products={topPicks} />
      </div>
    </div>
  );
}
