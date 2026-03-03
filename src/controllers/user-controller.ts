import { Request, Response } from "express"
import prisma from "../connections/prisma"

// GET ALL
export const getUsers = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany()
  res.json(users)
}

// CREATE
export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body

  const user = await prisma.user.create({
    data: { name, email }
  })

  res.status(201).json(user)
}

// UPDATE
export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const { name, email } = req.body

    const user = await prisma.user.update({
      where: { id },
      data: { name, email }
    })

    res.json(user)
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to update user",
      error: error.message
    })
  }
}

// DELETE
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    await prisma.user.delete({
      where: { id }
    })

    res.json({ message: "User deleted successfully" })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to delete user",
      error: error.message
    })
  }
}