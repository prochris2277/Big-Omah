import { useCallback, useEffect, useState } from "react";
import { getAllProducts } from "@/api/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (force = false) => {
    try {
      const data = await getAllProducts({ force });
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await getAllProducts();
        if (!cancelled) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load products");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const refetch = useCallback(() => {
    setLoading(true);
    return fetchProducts(true);
  }, [fetchProducts]);

  return { products, loading, error, refetch };
}
