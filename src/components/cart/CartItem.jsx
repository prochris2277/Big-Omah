import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function CartItem({ item }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex gap-4 border-b border-border py-4 last:border-b-0">
      <div className="size-24 shrink-0 overflow-hidden rounded-md bg-muted/30">
        <img
          src={item.image}
          alt={item.title}
          className="size-full object-contain p-2"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h3 className="line-clamp-2 text-sm font-semibold">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-md border border-border">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </Button>
            <span className="min-w-8 text-center text-sm">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => removeItem(item.productId)}
            aria-label="Remove item"
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </div>
    </div>
  );
}
