import type { Product, Author } from "./types";

// I'm assuming the content for the review page would come out of a CMS; frequently what happens 
// is that the frontend has to start work before the backend is ready, so i often just mock my best
// guess as to a data structure. The Review component would just be a dumb display component; 
// I'm assuming the page-level component would get the data from an API call or what have you 
// and just pass the required content down via props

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
