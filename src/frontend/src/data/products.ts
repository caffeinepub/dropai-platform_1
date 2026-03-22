export interface Product {
  id: number;
  name: string;
  category: "Electronics" | "Fashion" | "Home" | "Fitness" | "Beauty";
  sellPrice: number;
  costPrice: number;
  margin: number;
  demandScore: number;
  competition: "Low" | "Medium" | "High";
  image: string;
  supplierUrl: string;
}

const IMG_ELECTRONICS =
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop";
const IMG_FASHION =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop";
const IMG_HOME =
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop";
const IMG_FITNESS =
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop";
const IMG_BEAUTY =
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    category: "Electronics",
    sellPrice: 1999,
    costPrice: 599,
    margin: 70,
    demandScore: 92,
    competition: "Low",
    image: IMG_ELECTRONICS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 2,
    name: "Smart LED Strip",
    category: "Electronics",
    sellPrice: 799,
    costPrice: 249,
    margin: 69,
    demandScore: 88,
    competition: "Medium",
    image: IMG_ELECTRONICS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 3,
    name: "Portable Phone Charger",
    category: "Electronics",
    sellPrice: 1499,
    costPrice: 449,
    margin: 70,
    demandScore: 85,
    competition: "Medium",
    image: IMG_ELECTRONICS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 4,
    name: "Minimalist Watch",
    category: "Fashion",
    sellPrice: 2499,
    costPrice: 699,
    margin: 72,
    demandScore: 90,
    competition: "Low",
    image: IMG_FASHION,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 5,
    name: "Oversized Hoodie",
    category: "Fashion",
    sellPrice: 1299,
    costPrice: 399,
    margin: 69,
    demandScore: 87,
    competition: "High",
    image: IMG_FASHION,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 6,
    name: "Canvas Tote Bag",
    category: "Fashion",
    sellPrice: 599,
    costPrice: 149,
    margin: 75,
    demandScore: 82,
    competition: "Medium",
    image: IMG_FASHION,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 7,
    name: "Bamboo Desk Organizer",
    category: "Home",
    sellPrice: 999,
    costPrice: 299,
    margin: 70,
    demandScore: 78,
    competition: "Low",
    image: IMG_HOME,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 8,
    name: "LED Night Light",
    category: "Home",
    sellPrice: 499,
    costPrice: 149,
    margin: 70,
    demandScore: 83,
    competition: "Medium",
    image: IMG_HOME,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 9,
    name: "Aesthetic Planter Set",
    category: "Home",
    sellPrice: 1199,
    costPrice: 349,
    margin: 71,
    demandScore: 76,
    competition: "Low",
    image: IMG_HOME,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 10,
    name: "Resistance Band Set",
    category: "Fitness",
    sellPrice: 899,
    costPrice: 249,
    margin: 72,
    demandScore: 91,
    competition: "High",
    image: IMG_FITNESS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 11,
    name: "Yoga Mat Premium",
    category: "Fitness",
    sellPrice: 1599,
    costPrice: 499,
    margin: 69,
    demandScore: 88,
    competition: "Medium",
    image: IMG_FITNESS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 12,
    name: "Massage Gun Mini",
    category: "Fitness",
    sellPrice: 2999,
    costPrice: 899,
    margin: 70,
    demandScore: 85,
    competition: "Low",
    image: IMG_FITNESS,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 13,
    name: "Gua Sha Facial Tool",
    category: "Beauty",
    sellPrice: 799,
    costPrice: 199,
    margin: 75,
    demandScore: 89,
    competition: "Low",
    image: IMG_BEAUTY,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 14,
    name: "Vitamin C Serum",
    category: "Beauty",
    sellPrice: 1199,
    costPrice: 349,
    margin: 71,
    demandScore: 93,
    competition: "High",
    image: IMG_BEAUTY,
    supplierUrl: "https://aliexpress.com",
  },
  {
    id: 15,
    name: "Jade Roller Set",
    category: "Beauty",
    sellPrice: 699,
    costPrice: 199,
    margin: 72,
    demandScore: 86,
    competition: "Medium",
    image: IMG_BEAUTY,
    supplierUrl: "https://aliexpress.com",
  },
];

export const productNames = products.map((p) => p.name);
