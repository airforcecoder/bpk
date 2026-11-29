import { afterEach, describe, expect, it, vi } from "vitest";
import { getProducts, isDemoMode } from "./productService";
import { mockProducts } from "../data/mockProducts";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("getProducts", () => {
  it("returns products from the API", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => mockProducts }));
    expect(await getProducts()).toEqual(mockProducts);
  });
  it("accepts an object response with a products array", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ products: mockProducts }) }));
    expect(await getProducts()).toEqual(mockProducts);
  });
  it("returns an empty list when the API has no products", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));
    expect(await getProducts()).toEqual([]);
  });
  it("throws on an error status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(getProducts()).rejects.toThrow("500");
  });
  it("throws on a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fail")));
    await expect(getProducts()).rejects.toThrow();
  });
  it("rejects a malformed response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ nope: 1 }) }));
    await expect(getProducts()).rejects.toThrow();
  });
  it("uses mock data without calling fetch in demo mode", async () => {
    vi.stubEnv("VITE_DATA_MODE", "demo");
    const spy = vi.fn();
    vi.stubGlobal("fetch", spy);
    expect(isDemoMode()).toBe(true);
    expect(await getProducts()).toEqual(mockProducts);
    expect(spy).not.toHaveBeenCalled();
  });
});