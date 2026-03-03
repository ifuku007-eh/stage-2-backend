import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany()

    res.status(200).json({
      message: "Success get all users",
      data: users
    })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to get users",
      error: error.message
    })
  }
}

export const getUserById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    const user = await prisma.user.findUnique({
      where: { id }
    })

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      })
    }

    res.status(200).json({
      message: "Success get user",
      data: user
    })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to get user",
      error: error.message
    })
  }
}

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required"
      })
    }

    const user = await prisma.user.create({
      data: {
        name,
        email
      }
    })

    res.status(201).json({
      message: "User created successfully",
      data: user
    })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to create user",
      error: error.message
    })
  }
}

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const { name, email } = req.body

    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        email
      }
    })

    res.status(200).json({
      message: "User updated successfully",
      data: user
    })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to update user",
      error: error.message
    })
  }
}

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    await prisma.user.delete({
      where: { id }
    })

    res.status(200).json({
      message: "User deleted successfully"
    })
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to delete user",
      error: error.message
    })
  }
}