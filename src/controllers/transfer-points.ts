import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";

export const transferPoints = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { senderId, receiverId, amount } = req.body;

    if (amount <= 0) {
      throw new Error("Amount harus lebih dari 0");
    }

    const sender = await prisma.user.findUnique({
      where: { id: senderId }
    });

    if (!sender) {
      throw new Error("Sender tidak ditemukan");
    }

    if (sender.point < amount) {
      throw new Error("Point tidak cukup");
    }

    const result = await prisma.$transaction([
      prisma.user.update({
        where: { id: senderId },
        data: { point: sender.point - amount }
      }),

      prisma.user.update({
        where: { id: receiverId },
        data: { point: { increment: amount } }
      })
    ]);

    res.json({
      message: "Transfer berhasil",
      data: result
    });

  } catch (err) {
    next(err);
  }
};