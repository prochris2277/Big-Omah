import { Link } from "react-router-dom";
import { CartItem } from "@/components/cart/CartItem";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.price * item.quantity, 0)
  );

  if (!items.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center lg:px-6">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Browse our catalogue and add items to your cart.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-9 items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-white hover:bg-brand/90"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <Button variant="outline" size="sm" onClick={clearCart}>
          Clear cart
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}

        <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
          <span className="text-lg font-semibold">Subtotal</span>
          <span className="text-lg font-semibold">{formatPrice(totalPrice)}</span>
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex h-9 w-full items-center justify-center rounded-md bg-brand text-sm font-medium text-white hover:bg-brand/90"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
