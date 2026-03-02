export interface Product {
  id: number
  name: string
  price: number
}

export let products: Product[] = [
  { id: 1, name: "Sepatu", price: 300000 },
  { id: 2, name: "Baju", price: 150000 }
]