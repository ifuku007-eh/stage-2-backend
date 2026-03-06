import { Request, Response, NextFunction } from "express"
import prisma from "../connections/prisma"

export const authorizeProductOwner = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const supplier = (req as any).supplier
  const productId = Number(req.params.id)

  const product = await prisma.product.findUnique({
    where: { id: productId }
  })

  if (!product) {
    return res.status(404).json({ message: "Product not found" })
  }

  if (product.supplierId !== supplier.id) {
    return res.status(403).json({ message: "Forbidden" })
  }

  next()

}