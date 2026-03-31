import { Request, Response } from "express"
import prisma from "../prisma/client"

export const uploadProfilePicture = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.body.userId)

    console.log("BODY:", req.body)
    console.log("FILE:", req.file)

    if (!req.file) {
      return res.status(400).json({ message: "File tidak ada" })
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        profilePicture: req.file.filename,
      },
    })

    res.json({
      message: "Upload berhasil",
      user,
    })
  } catch (error: any) {
    console.log("ERROR DETAIL:", error) // 🔥 INI PENTING
    res.status(500).json({ message: "Error upload" })
  }
}