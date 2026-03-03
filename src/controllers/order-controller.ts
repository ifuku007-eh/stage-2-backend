import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const createOrder = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body

  const order = await prisma.order.create({
    data: {
      userId: Number(userId),
      productId: Number(productId),
      quantity: Number(quantity)
    }
  })

  res.status(201).json(order)
}

export const getOrders = async (req: Request, res: Response) => {
  const orders = await prisma.order.findMany({
    include: {
      user: true,
      product: true
    }
  })

  res.json(orders)
}

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    await prisma.order.delete({
      where: { id }
    })

    res.json({ message: "Order deleted successfully" })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to delete order",
      error: error.message
    })
  }
}