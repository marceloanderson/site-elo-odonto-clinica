import { describe, expect, it } from "vitest";
import { Route } from "@/routes/index";

describe("SEO and Social Sharing Embed Metadata", () => {
  const headFn = Route.options.head;

  it("defines head configuration function on the index route", () => {
    expect(typeof headFn).toBe("function");
  });

  it("includes all essential Open Graph metadata for social embeds", () => {
    const head = (
      headFn as () => {
        meta: Record<string, string>[];
        links: Record<string, string>[];
        scripts: { children: string }[];
      }
    )();
    const meta = head.meta;

    const findProperty = (prop: string) => meta.find((m) => m["property"] === prop)?.content;
    const findName = (name: string) => meta.find((m) => m["name"] === name)?.content;

    // Open Graph
    expect(findProperty("og:title")).toBe(
      "Elo Odonto Clínica | Odontologia moderna e Raio-X Panorâmico",
    );
    expect(findProperty("og:description")).toBe(
      "Seu sorriso merece um cuidado próximo. Conheça a Elo Odonto Clínica: atendimento acolhedor, tratamentos odontológicos e Raio-X Panorâmico no local.",
    );
    expect(findProperty("og:type")).toBe("website");
    expect(findProperty("og:site_name")).toBe("Elo Odonto Clínica");
    expect(findProperty("og:locale")).toBe("pt_BR");
    expect(findProperty("og:url")).toBe("https://site-elo-odonto-clinica.vercel.app/");

    // Open Graph Image
    const ogImage = findProperty("og:image");
    expect(ogImage).toBeDefined();
    expect(ogImage).toMatch(/^https:\/\/site-elo-odonto-clinica\.vercel\.app/);
    expect(ogImage).toContain("share-image.png");

    expect(findProperty("og:image:secure_url")).toBe(ogImage);
    expect(findProperty("og:image:type")).toBe("image/png");
    expect(findProperty("og:image:width")).toBe("635");
    expect(findProperty("og:image:height")).toBe("643");
    expect(findProperty("og:image:alt")).toBe(
      "Elo Odonto Clínica | Odontologia moderna e Raio-X Panorâmico",
    );

    // Twitter Cards
    expect(findName("twitter:card")).toBe("summary_large_image");
    expect(findName("twitter:title")).toBe(
      "Elo Odonto Clínica | Odontologia moderna e Raio-X Panorâmico",
    );
    expect(findName("twitter:description")).toBe(
      "Seu sorriso merece um cuidado próximo. Conheça a Elo Odonto Clínica: atendimento acolhedor, tratamentos odontológicos e Raio-X Panorâmico no local.",
    );
    expect(findName("twitter:image")).toBe(ogImage);
    expect(findName("twitter:image:alt")).toBe(
      "Elo Odonto Clínica | Odontologia moderna e Raio-X Panorâmico",
    );

    // Google Search Console verification
    expect(findName("google-site-verification")).toBe(
      "rckxLr6_sSpgDnokcYkJLvGj_uRdFTmzCpfHDKgs2ek",
    );
  });

  it("includes canonical link pointing to production domain", () => {
    const head = (headFn as () => { links: Record<string, string>[] })();
    const canonical = head.links.find((l) => l["rel"] === "canonical");

    expect(canonical?.href).toBe("https://site-elo-odonto-clinica.vercel.app/");
  });

  it("includes share image in structured JSON-LD schema", () => {
    const head = (headFn as () => { scripts: { children: string }[] })();
    const jsonLdScript = head.scripts.find(
      (s: { type?: string }) => s["type"] === "application/ld+json",
    );
    expect(jsonLdScript).toBeDefined();

    const data = JSON.parse(jsonLdScript?.children ?? "{}");
    expect(data.image).toMatch(/^https:\/\/site-elo-odonto-clinica\.vercel\.app/);
    expect(data.image).toContain("share-image.png");
    expect(data.url).toBe("https://site-elo-odonto-clinica.vercel.app/");
  });
});
