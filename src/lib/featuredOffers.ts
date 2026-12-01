/**
 * Ofertas sugeridas na página inicial (links de afiliado do GS Achados).
 * Para trocar: edite esta lista e coloque a foto em public/ofertas/ (quadrada, ~480 px).
 * Não há preço aqui de propósito: preço muda todo dia, e a página mostraria valor velho.
 */
export interface FeaturedOffer {
  title: string;
  store: "Mercado Livre" | "Shopee" | "Amazon" | "Magalu";
  highlight: string;
  image: string;
  url: string;
}

export const FEATURED_UPDATED = "2026-12-01";

export const FEATURED_OFFERS: FeaturedOffer[] = [
  {
    title: "Kit 10 Potes de Vidro Herméticos 640 ml Vitrex",
    store: "Mercado Livre",
    highlight: "Vedação hermética e vai do freezer ao forno. Nota 4,9.",
    image: "/ofertas/oferta-1.webp",
    url: "https://meli.la/2S4XCWx",
  },
  {
    title: "Cascata de Natal 400 LEDs 10 m com 8 Funções",
    store: "Shopee",
    highlight: "10 metros de luz e 8 efeitos ou luz fixa. Nota 4,9.",
    image: "/ofertas/oferta-2.webp",
    url: "https://s.shopee.com.br/2VtinRAlzT",
  },
  {
    title: "Árvore de Natal Pinheiro 2,10 m com 1.200 Galhos",
    store: "Mercado Livre",
    highlight: "Galhos realistas e 9 bolinhas de brinde. Nota 4,9.",
    image: "/ofertas/oferta-3.webp",
    url: "https://meli.la/1tyvxzR",
  },
  {
    title: "Smart TV Samsung 32\" HD LS32H5000",
    store: "Mercado Livre",
    highlight: "Wi-Fi e apps de streaming na tela HD. Nota 4,8.",
    image: "/ofertas/oferta-4.webp",
    url: "https://meli.la/1NEW5D7",
  },
  {
    title: "Globo de Neve de Vidro 8 cm para o Natal",
    store: "Shopee",
    highlight: "Enfeite de vidro que vira ótimo presente. Nota 4,9.",
    image: "/ofertas/oferta-5.webp",
    url: "https://s.shopee.com.br/5LDu9iSIRU",
  },
  {
    title: "Kit Sousplat e Caminho de Mesa de Natal",
    store: "Shopee",
    highlight: "Mesa posta de Natal com tecido premium. Nota 4,9.",
    image: "/ofertas/oferta-6.webp",
    url: "https://s.shopee.com.br/9AQciohI0E",
  },
];
