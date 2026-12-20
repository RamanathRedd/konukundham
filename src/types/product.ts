export interface Product {
  id: string
  number: number
  name: string
  category: string
  imageUrl: string
  imageAlt: string
  productUrl: string
  retailer: 'Amazon' | 'Flipkart'
  color: string
}
