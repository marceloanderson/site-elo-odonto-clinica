// Public contact details only. Complete these before publishing.
export const clinic = {
  name: "Elo Odonto Clínica",
  whatsapp: "551123623826", // Country code + area code + number, digits only. Example format: 55DDDNÚMERO.
  email: "",
  address: "",
  city: "",
  region: "",
  postalCode: "",
  cro: "", // Clinic registration and responsible dentist's name/CRO.
  instagram: "https://www.instagram.com/eloodontoclinica/",
  instagramHandle: "@eloodontoclinica",
  maps: "https://maps.app.goo.gl/6p4g5zrqGDnuhcjVA",
  siteUrl: import.meta.env["VITE_SITE_URL"] || "",
};

export function normalizePhone(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (/^55\d{10,11}$/.test(digits)) return digits;
  if (!digits.startsWith("55") && /^\d{10,11}$/.test(digits)) return `55${digits}`;
  return null;
}

export function formatPhone(number: string, includeCountryCode = false): string {
  const normalized = normalizePhone(number);
  if (!normalized) return number;
  const ddd = normalized.slice(2, 4);
  const rest = normalized.slice(4);
  const part1 = rest.length === 9 ? rest.slice(0, 5) : rest.slice(0, 4);
  const part2 = rest.length === 9 ? rest.slice(5) : rest.slice(4);
  const local = `(${ddd}) ${part1}-${part2}`;
  return includeCountryCode ? `+55 ${local}` : local;
}

export function whatsappLink(number: string, treatment = "uma avaliação") {
  const digits = normalizePhone(number);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Olá, Elo Odonto Clínica! Gostaria de agendar ${treatment}. Pode me ajudar?`)}`;
}

export const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#raio-x", label: "Raio-X Panorâmico" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#contato", label: "Contato" },
];
