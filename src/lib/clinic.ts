// Public contact details only. Complete these before publishing.
export const clinic = {
  name: "Elo Odonto Clínica",
  whatsapp: "", // Country code + area code + number, digits only. Example format: 55DDDNÚMERO.
  email: "",
  address: "",
  city: "",
  region: "",
  postalCode: "",
  cro: "", // Clinic registration and responsible dentist's name/CRO.
  instagram: "https://www.instagram.com/eloodontoclinica/",
  instagramHandle: "@eloodontoclinica",
  maps: "https://maps.app.goo.gl/6p4g5zrqGDnuhcjVA",
  siteUrl: import.meta.env['VITE_SITE_URL'] || "",
};

export function whatsappLink(number: string, treatment = "uma avaliação") {
  const digits = number.replace(/\D/g, "");
  if (!/^55\d{10,11}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Olá, Elo Odonto Clínica! Gostaria de agendar ${treatment}. Pode me ajudar?`)}`;
}

export const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#raio-x", label: "Raio-X Panorâmico" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#contato", label: "Contato" },
];
