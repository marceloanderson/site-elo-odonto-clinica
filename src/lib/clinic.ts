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
  siteUrl: import.meta.env["VITE_SITE_URL"] || "https://site-elo-odonto-clinica.vercel.app",
};

export function whatsappLink(number: string, treatment = "uma avaliação") {
  let digits = number.replace(/\D/g, "");
  if (/^\d{10,11}$/.test(digits)) {
    digits = `55${digits}`;
  }
  if (!/^55\d{10,11}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Olá, Elo Odonto Clínica! Gostaria de agendar ${treatment}. Pode me ajudar?`)}`;
}

export function formatPhone(number: string) {
  let digits = number.replace(/\D/g, "");
  if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) {
    digits = digits.slice(2);
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  return number;
}

export const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Conheça a Elo" },
  { href: "#raio-x", label: "Raio-X Panorâmico" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
];
