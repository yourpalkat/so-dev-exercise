import type { Product, Author } from "./types";

export const product:Product = {
  id: "1",
  title: "B&W P5 Headphones",
  rating: 8,
  price: 252,
  affiliateLink: "https://amazon.ca",
  pros: "Super high fidelity, excellent portability, unobtrusive design",
  cons: "Finicky cables, slightly uncomfortable over long periods",
  shouldBuy: "Yes, strong recommendation.",
  description:
    "I love these headphones and they're my go to cans when I'm sitting at my desk. The only major con is that they squeeze my head a bit if I wear them all day.",
  imageUrl: "p5.png",
};

export const author:Author = {
  id: "2",
  name: "John Smitherington",
  location: "Boise, Idaho",
  imageUrl: "john-smitherington.png",
};
