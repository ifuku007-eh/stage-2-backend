import { Request, Response } from "express"
import { products, Product } from "../models/product-model"

export const getAllProducts = (req: Request, res: Response) => {
  res.json(products)
}

export const getProductById = (req: Request, res: Response) => {
  const product = products.find(p => p.id === Number(req.params.id))

  if (!product)
    return res.status(404).json({ message: "Product not found" })

  res.json(product)
}

export const createProduct = (req: Request, res: Response) => {
  const { name, price } = req.body

  const newProduct: Product = {
    id: products.length + 1,
    name,
    price
  }

  products.push(newProduct)
  res.status(201).json(newProduct)
}

export const updateProduct = (req: Request, res: Response) => {
  const product = products.find(p => p.id === Number(req.params.id))

  if (!product)
    return res.status(404).json({ message: "Product not found" })

  product.name = req.body.name || product.name
  product.price = req.body.price || product.price

  res.json(product)
}

export const deleteProduct = (req: Request, res: Response) => {
  const index = products.findIndex(p => p.id === Number(req.params.id))

  if (index === -1)
    return res.status(404).json({ message: "Product not found" })

  products.splice(index, 1)
  res.json({ message: "Product deleted" })
}