export interface Service {
  title: string;
  description: string;
  image: string;
  features: string[];
  link: string;
}

export const services: Service[] = [
  {
    title: "Ohjelmistokehitys",
    description: "Ohjelmointipalvelut, räätälöidyt sovellukset ja jatkuva ylläpito yrityksille.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Ohjelmointipalvelut",
      "Sovellukset",
      "Ylläpito ja jatkokehitys",
    ],
    link: "#ohjelmistokehitys",
  },
  {
    title: "Tekoälyratkaisut",
    description: "Tekoälyratkaisut kotisivuille ja sovelluksiin.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Automaatiot",
      "AI-integraatiot",
    ],
    link: "#tekoalyratkaisut",
  },
];
