import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Brand, BrandSymbol } from "@/components/elo/brand";

describe("Brand component", () => {
  it("renders the brand link pointing to #inicio with the logo image", () => {
    const html = renderToStaticMarkup(<Brand />);

    expect(html).toContain('href="#inicio"');
    expect(html).toContain('class="brand"');
    expect(html).toContain('alt="Elo Odonto Clínica"');
    expect(html).toContain('class="brand-logo');
    expect(html).toContain("src=");
    expect(html).toContain("logo-elo-odonto-clinica");
  });

  it("applies extra className when provided", () => {
    const html = renderToStaticMarkup(<Brand className="custom-class" />);

    expect(html).toContain('class="brand custom-class"');
  });

  it("renders BrandSymbol component correctly", () => {
    const html = renderToStaticMarkup(<BrandSymbol className="custom-symbol" />);

    expect(html).toContain("<svg");
    expect(html).toContain('class="custom-symbol"');
  });
});
