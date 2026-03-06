import { Request, Response, NextFunction } from "express"

export const adminOnly = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const supplier = (req as any).supplier

  if (supplier.role !== "admin") {
    return res.status(403).json({
      message: "Admin only access"
    })
  }

  next()
}