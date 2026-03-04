import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getProducts = async (req: Request, res: Response) => {
  const {
    minPrice,
    maxPrice,
    sortBy = "id",
    order = "asc",
    limit = "10",
    offset = "0"
  } = req.query

  const products = await prisma.product.findMany({
    where: {
      price: {
        gte: minPrice ? Number(minPrice) : undefined,
        lte: maxPrice ? Number(maxPrice) : undefined
      }
    },
    orderBy: {
      [sortBy as string]: order === "desc" ? "desc" : "asc"
    },
    take: Number(limit),
    skip: Number(offset)
  })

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
}

export const deleteProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id)

  await prisma.product.delete({
    where: { id }
  })

  res.json({ message: "Product deleted" })
}