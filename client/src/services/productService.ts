import { mockProducts, type Product } from "../data/mockProducts";

export function isDemoMode(): boolean {
  return (
    import.meta.env.VITE_DATA_MODE === "demo" ||
    (typeof window !== "undefined" &&
      window.location.hostname.endsWith("github.io"))
  );
}

export async function getProducts(): Promise<Product[]> {
  if (isDemoMode()) return mockProducts;

  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`Products request failed (${res.status})`);

  const data = await res.json();
  const products = Array.isArray(data) ? data : data.products;
  if (!Array.isArray(products)) throw new Error("Unexpected products response");
  return products as Product[];
}