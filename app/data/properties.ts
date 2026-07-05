export type Property = {
  id: number;
  title: string;
  location: string;
  price: number;
  image: string;
  type: "buy" | "rent";
  featured?: boolean;
  bedrooms: number;
  bathrooms: number;
  area: number;
  description: string;
};

export const properties: Property[] = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "Manchester",
    price: 450000,
    type: "buy",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    featured: true,
    bedrooms: 2,
    bathrooms: 2,
    area: 850,
    description:
      "A modern apartment in the heart of Manchester with an open-plan kitchen, spacious living room and excellent transport links.",
  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "London",
    price: 1250000,
    type: "buy",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
    featured: false,
    bedrooms: 5,
    bathrooms: 4,
    area: 3200,
    description:
      "Luxury detached villa with landscaped gardens, private driveway and stunning contemporary interiors.",
  },
  {
    id: 3,
    title: "City Studio",
    location: "Leeds",
    price: 1800,
    type: "rent",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    featured: true,
    bedrooms: 1,
    bathrooms: 1,
    area: 450,
    description:
      "A stylish city studio perfect for professionals, close to shops, restaurants and public transport.",
  },
];