import { apiClient } from "@/api/client";

let productsCache = null;
let productsPromise = null;

export async function getAllProducts({ force = false } = {}) {
  if (!force && productsCache) {
    return productsCache;
  }

  if (!force && productsPromise) {
    return productsPromise;
  }

  productsPromise = apiClient("/products")
    .then((products) => {
      productsCache = products;
      return products;
    })
    .finally(() => {
      productsPromise = null;
    });

  return productsPromise;
}

export async function getProductById(id) {
  return apiClient(`/products/${id}`);
}

export async function getProductsByCategory(category) {
  return apiClient(`/products/category/${encodeURIComponent(category)}`);
}

export async function getCategories() {
  return apiClient("/products/categories");
}

export function clearProductsCache() {
  productsCache = null;
  productsPromise = null;
}
