import { Request, Response } from "express"
import { orders, Order } from "../models/order-model"
import { products } from "../models/product-model"

export const getAllOrders = (req: Request, res: Response) => {
  res.json(orders)
}

export const createOrder = (req: Request, res: Response) => {
  const { items } = req.body

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: "Items must be an array" })
  }

  let total = 0

  for (const item of items) {
    const product = products.find(p => p.id === item.productId)

    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    total += product.price * item.quantity
  }

  const newOrder: Order = {
    id: orders.length + 1,
    items,
    total
  }

  orders.push(newOrder)

  res.status(201).json(newOrder)
}