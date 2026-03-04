import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getPosts = async (req: Request, res: Response) => {
  const { category, userId } = req.query

  const posts = await prisma.post.findMany({
    where: {
      category: category ? String(category) : undefined,
      userId: userId ? Number(userId) : undefined
    },
    include: {
      user: true
    }
  })

  res.json(posts)
}

export const getPostComments = async (req: Request, res: Response) => {
  const { id } = req.params
  const { limit = "5", offset = "0" } = req.query

  const comments = await prisma.comment.findMany({
    where: {
      postId: Number(id)
    },
    take: Number(limit),
    skip: Number(offset),
    orderBy: {
      createdAt: "desc"
    },
    include: {
      user: true
    }
  })

  res.json(comments)
}

export const getCommentsSummary = async (req: Request, res: Response) => {
  const { limit = "10", offset = "0", minComments } = req.query

  const summary = await prisma.comment.groupBy({
    by: ["postId"],
    _count: {
      id: true
    },
    having: minComments
      ? {
          id: {
            _count: {
              gt: Number(minComments)
            }
          }
        }
      : undefined,
    orderBy: {
      postId: "asc"
    },
    take: Number(limit),
    skip: Number(offset)
  })

  res.json(summary)
}

export const createPost = async (req: Request, res: Response) => {
  const { title, content, category, userId } = req.body

  const post = await prisma.post.create({
    data: {
      title,
      content,
      category,
      userId: Number(userId)
    }
  })

  res.status(201).json(post)
}

export const createComment = async (req: Request, res: Response) => {
  const { content, userId, postId } = req.body

  const comment = await prisma.comment.create({
    data: {
      content,
      userId: Number(userId),
      postId: Number(postId)
    }
  })

  res.status(201).json(comment)
}