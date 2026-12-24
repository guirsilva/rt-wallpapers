/** Dados de contato e links usados em todo o site. */
export const site = {
  name: "RT Wallpapers",
  tagline: "Expert wallpaper installation in Houston & across Texas",
  phone: "(346) 755-6388",
  phoneHref: "tel:+13467556388",
  smsHref: "sms:+13467556388",
  whatsappHref: "https://wa.me/13467556388",
  email: "rt.wallpapers01@gmail.com",
  instagram: "@rt.wallpapers",
  instagramHref: "https://www.instagram.com/rt.wallpapers/",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
] as const;

export const quoteHref = "/free-quote";

export const retailers = [
  {
    name: "Rebel Walls",
    domain: "rebelwalls.com",
    href: "https://rebelwalls.com",
  },
  {
    name: "Giffy Walls",
    domain: "giffywalls.com",
    href: "https://giffywalls.com",
  },
  { name: "Wallism", domain: "wallism.com/us", href: "https://wallism.com/us" },
] as const;
