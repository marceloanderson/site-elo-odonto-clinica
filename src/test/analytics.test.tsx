import { describe, expect, it } from "vitest";
import { Route } from "@/routes/__root";

describe("Analytics and Google Tag Manager tracking", () => {
  const headFn = Route.options.head;

  it("defines head configuration function on the root route", () => {
    expect(typeof headFn).toBe("function");
  });

  it("configures Google Tag Manager script with correct ID GTM-K4479XTK", () => {
    const head = (
      headFn as () => {
        scripts: { async?: boolean; src?: string; children?: string }[];
      }
    )();

    expect(head.scripts).toBeDefined();
    expect(Array.isArray(head.scripts)).toBe(true);

    const gtmScript = head.scripts.find((s) => s.src?.includes("googletagmanager.com/gtm.js"));
    expect(gtmScript).toBeDefined();
    expect(gtmScript?.async).toBe(true);
    expect(gtmScript?.src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-K4479XTK");
  });

  it("initializes dataLayer and gtag function in head scripts", () => {
    const head = (
      headFn as () => {
        scripts: { children?: string }[];
      }
    )();

    const inlineScript = head.scripts.find((s) => s.children?.includes("window.dataLayer"));
    expect(inlineScript).toBeDefined();
    expect(inlineScript?.children).toContain("window.dataLayer = window.dataLayer || [];");
    expect(inlineScript?.children).toContain("function gtag(){dataLayer.push(arguments);}");
    expect(inlineScript?.children).toContain("gtag('js', new Date());");
  });
});
