import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const addProduct = async (req: Request, res: Response) => {

  try {

    const { name, price, stock } = req.body
    const supplier = (req as any).supplier

    if (name.length < 3) {
      return res.status(400).json({
        message: "Name must be at least 3 characters"
      })
    }

    if (price < 0) {
      return res.status(400).json({
        message: "Price cannot be negative"
      })
    }

    if (stock < 0) {
      return res.status(400).json({
        message: "Stock cannot be negative"
      })
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        supplierId: supplier.id
      }
    })

    res.status(201).json(product)

  } catch (error) {
    res.status(500).json({ message: "Failed to add product" })
  }

}

export const deleteProduct = async (req: Request, res: Response) => {

  const { id } = req.params

  await prisma.product.delete({
    where: {
      id: Number(id)
    }
  })

  res.json({
    message: "Product deleted by admin"
  })
}