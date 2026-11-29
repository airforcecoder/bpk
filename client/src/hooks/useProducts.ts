import { useCallback, useEffect, useState } from "react";
import { getProducts, isDemoMode } from "../services/productService";
import type { Product } from "../data/mockProducts";

type Result = { attempt: number; products: Product[]; failed: boolean };

export function useProducts() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let cancelled = false;
    getProducts()
      .then((products) => {
        if (!cancelled) setResult({ attempt, products, failed: false });
      })
      .catch(() => {
        if (!cancelled) setResult({ attempt, products: [], failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  const loading = result === null || result.attempt !== attempt;
  const status: "loading" | "ready" | "error" = loading
    ? "loading"
    : result.failed
      ? "error"
      : "ready";

  return {
    products: loading ? [] : result.products,
    status,
    retry,
    isDemo: isDemoMode(),
  };
}