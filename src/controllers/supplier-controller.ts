import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const updateStockFromSuppliers = async (req: Request, res: Response) => {
  const { updates } = req.body

  try {
    const result = await prisma.$transaction(
      updates.map((item: any) =>
        prisma.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              increment: item.quantity
            }
          }
        })
      )
    )

    res.json({
      message: "Stock updated successfully",
      result
    })
  } catch (error) {
    res.status(500).json({
      message: "Error updating stock",
      error
    })
  }
}