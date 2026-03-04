import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getOrders = async (req: Request, res: Response) => {
  const orders = await prisma.order.findMany({
    include: {
      user: true,
      product: true
    }
  })

  res.json(orders)
}

export const createOrder = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body

  const product = await prisma.product.findUnique({
    where: { id: Number(productId) }
  })

  if (!product) {
    return res.status(404).json({ message: "Product not found" })
  }

  if (product.stock < quantity) {
    return res.status(400).json({ message: "Stock not enough" })
  }

  const total = product.price * quantity

  const order = await prisma.order.create({
    data: {
      userId: Number(userId),
      productId: Number(productId),
      quantity: Number(quantity),
      total
    }
  })

  await prisma.product.update({
    where: { id: Number(productId) },
    data: {
      stock: product.stock - quantity
    }
  })

  res.status(201).json(order)
}

export const getOrderSummary = async (req: Request, res: Response) => {
  const { limit = "10", offset = "0" } = req.query

  const summary = await prisma.order.groupBy({
    by: ["userId"],
    _count: {
      id: true
    },
    _sum: {
      total: true
    },
    orderBy: {
      userId: "asc"
    },
    take: Number(limit),
    skip: Number(offset)
  })

  res.json(summary)
}