import { describe, expect, it } from "vitest";
import { filterCatalog, SIZES, sizeOrder, type CatalogProduct } from "@/lib/catalog";

describe("sizes", () => {
  it("includes XXL and Free Size, in display order", () => {
    expect(SIZES).toEqual(["XS", "S", "M", "L", "XL", "XXL", "Free Size"]);
    const shuffled = ["Free Size", "XXL", "M", "XS"];
    expect([...shuffled].sort((a, b) => sizeOrder(a) - sizeOrder(b))).toEqual([
      "XS",
      "M",
      "XXL",
      "Free Size",
    ]);
  });

  it("filters by the new sizes", () => {
    const p = (slug: string, size: string, stock = 1) =>
      ({ slug, sizes: [{ size, stock }] }) as unknown as CatalogProduct;
    const list = [p("a", "Free Size"), p("b", "XXL"), p("c", "XXL", 0)];
    expect(filterCatalog(list, { size: "XXL" }).map((x) => x.slug)).toEqual(["b"]);
    expect(filterCatalog(list, { size: "Free Size" }).map((x) => x.slug)).toEqual(["a"]);
  });
});
