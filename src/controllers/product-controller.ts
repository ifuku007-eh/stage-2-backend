import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getProducts = async (req: Request, res: Response) => {
  const products = await prisma.product.findMany()
  res.json(products)
}

export const createProduct = async (req: Request, res: Response) => {
  const { name, price, stock } = req.body

  const product = await prisma.product.create({
    data: {
      name,
      price: Number(price),
      stock: Number(stock)
    }
  })

  res.status(201).json(product)
}

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const { name, price, stock } = req.body

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: Number(price),
        stock: Number(stock)
      }
    })

    res.json(product)
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to update product",
      error: error.message
    })
  }
}

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    await prisma.product.delete({
      where: { id }
    })

    res.json({ message: "Product deleted successfully" })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message
    })
  }
}