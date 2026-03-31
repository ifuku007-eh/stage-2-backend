import { Request, Response } from "express"
import prisma from "../prisma/client"

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock } = req.body

    const file = req.file
    const image = file ? file.filename : null

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        image
      }
    })

    res.json({
      message: "Product berhasil dibuat",
      product
    })

  } catch (error) {
    console.log("ERROR CREATE PRODUCT:", error)
    res.status(500).json({ message: "Error create product" })
  }
}