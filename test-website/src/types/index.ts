// src/types/index.ts

export type Product = {
  id: string;
  code: string;
  name: string;
  category: 'outer' | 'second-skin' | 'footing' | 'objects';
  categoryLabel: string;
  price: number;
  description: string;
  details: string[];
  materials: string;
  weight: string;
  origin: string;
  images: string[];
  sizes: string[];
  inStock: boolean;
  featured?: boolean;
};

export type CartItem = {
  product: Product;
  size: string;
  quantity: number;
};

export type MaterialSpec = {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  gauge: string;
  density: string;
  tensile: string;
  finish: string;
  image: string;
  macroZoom: string;
};

export type RunwayLook = {
  lookNumber: string;
  title: string;
  pieces: string;
  silhouette: string;
  timeCode: string;
  image: string;
};
