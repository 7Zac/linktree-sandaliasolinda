export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export type StoreLink = {
  id: "site" | "magalu" | "tiktok";
  title: string;
  subtitle: string;
  href: string;
};

export const STORE_LINKS: StoreLink[] = [
  {
    id: "site",
    title: "Site oficial",
    subtitle: "Toda a coleção Sandálias Olinda",
    href: "https://www.sandaliasolinda.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
  },
  {
    id: "magalu",
    title: "Magazine Luiza",
    subtitle: "Nossa loja no Magalu",
    href: "https://www.magazineluiza.com.br/lojista/sandaliasolinda/",
  },
  {
    id: "tiktok",
    title: "TikTok Shop",
    subtitle: "Confira a loja no TikTok",
    href: "https://vt.tiktok.com/ZSghvP6AA/",
  },
];

export const UFS = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA",
  "PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];
