import { Request, Response } from "express"
import prisma from "../prisma/client"

export const uploadProfilePicture = async (req: Request, res: Response) => {
  try {
    const file = req.file
    const userId = Number(req.params.id)

    console.log("PARAM ID:", req.params.id)
    console.log("FILE:", file)

    if (!file) {
      return res.status(400).json({ message: "File tidak ada" })
    }

    const user = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        profilePicture: file.filename,
      },
    })

    res.json({
      message: "Upload berhasil",
      user,
    })
  } catch (error: any) {
    console.log("ERROR DETAIL:", error)
    res.status(500).json({ message: error.message })
  }
}