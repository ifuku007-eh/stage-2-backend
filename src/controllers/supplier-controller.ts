import { Request, Response } from "express"
import prisma from "../connections/prisma"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const SECRET = "jwt-secret"

export const registerSupplier = async (req: Request, res: Response) => {

  try {

    const { name, email, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const supplier = await prisma.supplier.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "supplier"
      }
    })

    res.status(201).json(supplier)

  } catch (error) {

    res.status(500).json({
      message: "Failed to register supplier",
      error
    })

  }

}

export const loginSupplier = async (req: Request, res: Response) => {

  const { email, password } = req.body

  const supplier = await prisma.supplier.findUnique({
    where: { email }
  })

  if (!supplier) {
    return res.status(404).json({ message: "Supplier not found" })
  }

  const valid = await bcrypt.compare(password, supplier.password)

  if (!valid) {
    return res.status(401).json({ message: "Wrong password" })
  }

  const token = jwt.sign(
    {
      id: supplier.id,
      role: supplier.role
    },
    SECRET,
    { expiresIn: "1h" }
  )

  res.json({ token })
}

export const getSupplierProducts = async (req: Request, res: Response) => {

  try {

    const supplier = (req as any).supplier

    const products = await prisma.product.findMany({
      where: {
        supplierId: supplier.id
      }
    })

    res.json(products)

  } catch (error) {
    res.status(500).json({ message: "Failed to get products" })
  }

}