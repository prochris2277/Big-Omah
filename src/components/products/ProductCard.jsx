import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <Card className="overflow-hidden border-border/60 py-0 shadow-none transition-shadow group-hover:shadow-md">
        <CardContent className="p-0">
          <div className="aspect-square overflow-hidden bg-muted/30">
            <img
              src={product.image}
              alt={product.title}
              className="size-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src =
                  "https://placehold.co/400x400?text=No+Image";
              }}
            />
          </div>
          <div className="space-y-1 p-4">
            <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
              {product.title}
            </h3>
            <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
