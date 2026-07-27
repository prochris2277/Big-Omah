import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import { useProduct } from "@/hooks/useProduct";
import { useCartStore } from "@/stores/cartStore";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function ProductDetailPage() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-2 lg:px-6">
        <Skeleton className="aspect-square w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <ErrorState message={error || "Product not found."} />
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium shadow-xs hover:bg-muted"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Continue shopping
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl bg-muted/30 p-8">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto max-h-[420px] w-full object-contain"
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <Badge variant="secondary" className="capitalize">
              {product.category}
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {product.title}
            </h1>
            <p className="text-2xl font-semibold text-brand">
              {formatPrice(product.price)}
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span>
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>
          </div>

          <p className="leading-relaxed text-muted-foreground">{product.description}</p>

          <Button
            size="lg"
            className="bg-brand text-white hover:bg-brand/90"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="size-4" />
            {added ? "Added to cart!" : "Add to cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}
