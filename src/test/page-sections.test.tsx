import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Route } from "@/routes/index";

describe("Page sections and block division", () => {
  it("renders both Conheça a Elo (#sobre) and Raio-X Panorâmico (#raio-x) as distinct blocks", () => {
    const Component = Route.options.component;
    expect(Component).toBeDefined();

    if (!Component) return;
    const html = renderToStaticMarkup(<Component />);

    // Conheça a Elo section
    expect(html).toContain('id="sobre"');
    expect(html).toContain("Conheça a Elo Odonto Clínica");
    expect(html).toContain("Mais que uma clínica.");
    expect(html).toContain("Corpo clínico integrado e experiente");
    expect(html).toContain('alt="Corpo clínico da Elo Odonto Clínica reunido no consultório"');
    expect(html).toContain("CORPO CLÍNICO ELO");

    // Hero CTA button links to #sobre
    expect(html).toContain('href="#sobre"');

    // Raio-X Panorâmico section is separate and has its own id and content
    expect(html).toContain('id="raio-x"');
    expect(html).toContain("Seu Raio-X Panorâmico.");
    expect(html).toContain("TECNOLOGIA QUE APROXIMA");
  });
});
