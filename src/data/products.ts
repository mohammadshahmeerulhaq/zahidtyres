export type Product = {
  id: number;
  name: string;
  brand: "BKT" | "Solideal" | "Aichi" | "Trelleborg";
  category: "earthmover" | "forklift" | "port" | "solid" | "construction";
  application: string;
  size: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  { id: 1, name: "BKT Container King", brand: "BKT", category: "port", application: "Port Equipment", size: "Available on request", image: "/product-images/bkt-container-king.jpg", description: "BKT tyre for demanding container and port operations." },
  { id: 2, name: "BKT EM937", brand: "BKT", category: "earthmover", application: "Earthmover", size: "Available on request", image: "/product-images/bkt-em937.jpg", description: "Earthmover tyre for heavy construction and off-road applications." },
  { id: 3, name: "BKT Rock Grip", brand: "BKT", category: "earthmover", application: "Mining & Quarry", size: "Available on request", image: "/product-images/bkt-rock-grip.jpg", description: "Heavy-duty BKT tyre for rugged and abrasive surfaces." },
  { id: 4, name: "BKT SM54", brand: "BKT", category: "construction", application: "Construction", size: "Available on request", image: "/product-images/bkt-sm54.jpg", description: "Construction and industrial tyre from BKT." },
  { id: 5, name: "BKT Super Grader G2", brand: "BKT", category: "construction", application: "Graders", size: "Available on request", image: "/product-images/bkt-super-grader-g2.jpg", description: "Grader tyre for construction and road maintenance." },
  { id: 6, name: "BKT XL Grip", brand: "BKT", category: "earthmover", application: "Heavy Earthmover", size: "Available on request", image: "/product-images/bkt-xl-grip.jpg", description: "BKT tyre designed for heavy earthmover duties." },
  { id: 7, name: "Solideal LME3", brand: "Solideal", category: "forklift", application: "Material Handling", size: "Available on request", image: "/product-images/solideal-lme3.jpg", description: "Solideal tyre for material handling equipment." },
  { id: 8, name: "Solideal RM E3", brand: "Solideal", category: "earthmover", application: "Construction", size: "Available on request", image: "/product-images/solideal-rm-e3.jpg", description: "Solideal construction tyre for demanding worksites." },
  { id: 9, name: "Solideal SL G2", brand: "Solideal", category: "construction", application: "Graders", size: "Available on request", image: "/product-images/solideal-sl-g2.jpg", description: "Solideal tyre for construction and grader applications." },
  { id: 10, name: "Solideal SM C1", brand: "Solideal", category: "forklift", application: "Industrial", size: "Available on request", image: "/product-images/solideal-sm-c1.jpg", description: "Solideal industrial tyre for continuous operations." },
  { id: 11, name: "Solideal TM R4", brand: "Solideal", category: "construction", application: "Construction", size: "Available on request", image: "/product-images/solideal-tm-r4.jpg", description: "Solideal R4 pattern tyre for construction equipment." },
  { id: 12, name: "Aichi ME 310", brand: "Aichi", category: "solid", application: "Aerial & Industrial", size: "Available on request", image: "/product-images/aichi-me-310.jpg", description: "Aichi solid tyre for industrial and specialist equipment." },
  { id: 13, name: "Aichi Snow Tire", brand: "Aichi", category: "solid", application: "Winter Equipment", size: "Available on request", image: "/product-images/aichi-snow-tire.jpg", description: "Aichi tyre for snow and low-temperature conditions." },
  { id: 14, name: "Aichi Softone", brand: "Aichi", category: "solid", application: "Forklift & Industrial", size: "Available on request", image: "/product-images/aichi-softone.jpg", description: "Japanese Aichi solid rubber tyre for industrial use." },
  { id: 15, name: "Aichi Color Tire", brand: "Aichi", category: "solid", application: "Industrial", size: "Available on request", image: "/product-images/aichi-color-tire.jpg", description: "Aichi solid rubber tire for specialized industrial applications." },
  { id: 16, name: "Aichi Cary Ace", brand: "Aichi", category: "solid", application: "Industrial", size: "Available on request", image: "/product-images/aichi-cary-ace.jpg", description: "Aichi Cary Ace solid tyre." },
  { id: 17, name: "Trelleborg Elite XP", brand: "Trelleborg", category: "forklift", application: "Material Handling", size: "Available on request", image: "/product-images/trelleborg-elite-xp.jpg", description: "Trelleborg Elite XP tyre for material handling and industrial equipment." },
  { id: 18, name: "Trelleborg Pit Stop Line", brand: "Trelleborg", category: "forklift", application: "Forklift", size: "Available on request", image: "/product-images/trelleborg-pit-stop-line.jpg", description: "Trelleborg industrial tyre for forklift and warehousing applications." },
  { id: 19, name: "Trelleborg T900", brand: "Trelleborg", category: "forklift", application: "Forklift", size: "Available on request", image: "/product-images/trelleborg-t900.jpg", description: "Trelleborg T900 tyre for material handling equipment." },
  { id: 20, name: "Trelleborg TR 900", brand: "Trelleborg", category: "forklift", application: "Industrial", size: "Available on request", image: "/product-images/trelleborg-tr-900.jpg", description: "Trelleborg TR 900 industrial tyre." },
  { id: 21, name: "Trelleborg T-800", brand: "Trelleborg", category: "forklift", application: "Industrial", size: "Available on request", image: "/product-images/trelleborg-t-800.jpeg", description: "Trelleborg T-800 tyre for industrial and material handling use." },
];
