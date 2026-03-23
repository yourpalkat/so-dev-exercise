export interface Product {
  id: string,
  title: string,
  rating: number,
  price: number,
  affiliateLink: string,
  pros: string,
  cons: string,
  shouldBuy: string,
  description: string,
  imageUrl: string,
}

export interface Author {
  id: string,
  name: string,
  location: string,
  imageUrl: string,
}