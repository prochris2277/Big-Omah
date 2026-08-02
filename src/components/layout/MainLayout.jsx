import { Link, NavLink, Outlet } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/layout/Footer";
import { SearchBar } from "@/components/shared/SearchBar";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { APP_NAME, NAV_CATEGORIES } from "@/lib/constants";
import { useCartStore } from "@/stores/cartStore";
import { useIsAuthenticated } from "@/stores/authStore";

function Header() {
  const totalItems = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  const isAuthenticated = useIsAuthenticated();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80   justify-between">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div className="flex items-center justify-between gap-8">
          <Link to="/" className="text-4xl font-serif font-semibold tracking-tight pr-10">
            {APP_NAME}
          </Link>
          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <Link
              to={isAuthenticated ? "/account" : "/login"}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm hover:bg-muted"
            >
              <User className="size-4" />
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm hover:bg-muted"
            >
              <ShoppingCart className="size-4" />
              {totalItems > 0 ? (
                <Badge className="absolute -top-1 -right-1 size-5 justify-center rounded-full bg-brand p-0 text-[10px] text-white">
                  {totalItems}
                </Badge>
              ) : null}
            </Link>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {NAV_CATEGORIES.map((category) => (
            <NavLink
              key={category.slug}
              to={`/category/${category.slug}`}
              className={({ isActive }) =>
                isActive ? "text-brand" : "text-foreground/80 hover:text-foreground"
              }
            >
              {category.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-4">
          <SearchBar className="w-full ml-7 lg:max-w-xs xl:max-w-sm" />

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Link
              to={isAuthenticated ? "/account" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
            >
              <User className="size-4" />
              <span>Account</span>
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
            >
              <ShoppingCart className="size-4" />
              <span>Cart</span>
              {totalItems > 0 ? (
                <Badge className="ml-1 bg-brand text-white hover:bg-brand">
                  {totalItems}
                </Badge>
              ) : null}
            </Link>
          </div>
        </div>
      </div>

      <nav className="flex gap-4 overflow-x-auto border-t border-border px-4 py-2 text-sm lg:hidden">
        {NAV_CATEGORIES.map((category) => (
          <NavLink
            key={category.slug}
            to={`/category/${category.slug}`}
            className={({ isActive }) =>
              `whitespace-nowrap ${isActive ? "font-medium text-brand" : "text-foreground/80"}`
            }
          >
            {category.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
