import { Request, Response } from "express"
import prisma from "../prisma/client"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const SECRET = "secret"

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body

    console.log("BODY:", req.body)

    const hashed = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
      },
    })

    res.json({ message: "Register berhasil", user })
  } catch (error: any) {
    console.log("ERROR REGISTER:", error) // 🔥 LIHAT INI DI TERMINAL
    res.status(500).json({ message: error.message }) // 🔥 tampilkan asli
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return res.status(400).json({ message: "User tidak ditemukan" })
    }

    const valid = await bcrypt.compare(password, user.password)

    if (!valid) {
      return res.status(400).json({ message: "Password salah" })
    }

    const token = jwt.sign({ id: user.id }, SECRET)

    res.json({ message: "Login berhasil", token })
  } catch (error) {
    res.status(500).json({ message: "Error login" })
  }
}