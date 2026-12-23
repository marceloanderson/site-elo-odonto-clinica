import { describe, expect, it } from "vitest";
import { clinic, formatPhone, navigation, whatsappLink } from "@/lib/clinic";

describe("Clinic contact destinations", () => {
  it("uses the official Instagram supplied by the clinic", () => {
    expect(clinic.instagram).toBe("https://www.instagram.com/eloodontoclinica/");
  });
  it("uses the Google Maps destination supplied by the clinic", () => {
    expect(clinic.maps).toBe("https://maps.app.goo.gl/6p4g5zrqGDnuhcjVA");
  });
  it("configures the official WhatsApp number for the clinic", () => {
    expect(clinic.whatsapp).toBe("551123623826");
    const link = whatsappLink(clinic.whatsapp);
    expect(link?.split("?")[0]).toBe("https://wa.me/551123623826");
    expect(decodeURIComponent(link ?? "")).toContain(
      "Olá, Elo Odonto Clínica! Gostaria de agendar uma avaliação. Pode me ajudar?",
    );
  });
  it("formats the phone number correctly for display", () => {
    expect(formatPhone(clinic.whatsapp)).toBe("(11) 2362-3826");
    expect(formatPhone("1123623826")).toBe("(11) 2362-3826");
    expect(formatPhone("5511999991234")).toBe("(11) 99999-1234");
  });
  it("does not send a visitor to an invented WhatsApp number", () => {
    expect(whatsappLink("")).toBeNull();
    expect(whatsappLink("123")).toBeNull();
  });
  it("handles numbers provided with or without country code", () => {
    const linkWithoutDDI = whatsappLink("1123623826", "uma avaliação");
    expect(linkWithoutDDI?.split("?")[0]).toBe("https://wa.me/551123623826");
  });
  it("sends the requested exam in the WhatsApp message", () => {
    const link = whatsappLink("55 (11) 99999-1234", "um Raio-X Panorâmico");
    expect(link?.split("?")[0]).toBe("https://wa.me/5511999991234");
    expect(decodeURIComponent(link ?? "")).toContain("Gostaria de agendar um Raio-X Panorâmico.");
  });
  it("configures the default production site URL", () => {
    expect(clinic.siteUrl).toBe("https://site-elo-odonto-clinica.vercel.app");
  });
});

describe("Clinic site navigation", () => {
  it("includes navigation link to Conheça a Elo pointing to #sobre", () => {
    const aboutLink = navigation.find((item) => item.href === "#sobre");
    expect(aboutLink).toBeDefined();
    expect(aboutLink?.label).toBe("Conheça a Elo");
  });

  it("includes dedicated navigation link to Raio-X Panorâmico pointing to #raio-x", () => {
    const xrayLink = navigation.find((item) => item.href === "#raio-x");
    expect(xrayLink).toBeDefined();
    expect(xrayLink?.label).toBe("Raio-X Panorâmico");
  });

  it("maintains the logical sequential order of page sections in navigation", () => {
    const hrefs = navigation.map((item) => item.href);
    expect(hrefs).toEqual([
      "#inicio",
      "#sobre",
      "#raio-x",
      "#tratamentos",
      "#diferenciais",
      "#contato",
    ]);
  });
});
