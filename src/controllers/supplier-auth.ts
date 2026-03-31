import { Request, Response } from "express"
import jwt from "jsonwebtoken"

const SECRET = "secret"

export const loginSupplier = (req: Request, res: Response) => {
  const { username } = req.body

  const token = jwt.sign({ username, role: "SUPPLIER" }, SECRET)

  res.json({
    message: "Login supplier berhasil",
    token
  })
}