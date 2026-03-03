import { Request, Response } from "express"
import prisma from "../connections/prisma"

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: true
      }
    })

    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" })
  }
}

export const getPostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true }
    })

    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    res.json(post)
  } catch (error) {
    res.status(500).json({ message: "Error fetching post" })
  }
}

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, authorId } = req.body

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: Number(authorId)
      }
    })

    res.status(201).json(post)
  } catch (error) {
    res.status(500).json({ message: "Error creating post" })
  }
}

export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const { title, content } = req.body

    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content
      }
    })

    res.json(post)
  } catch (error) {
    res.status(404).json({ message: "Post not found" })
  }
}

export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)

    await prisma.post.delete({
      where: { id }
    })

    res.json({ message: "Post deleted" })
  } catch (error) {
    res.status(404).json({ message: "Post not found" })
  }
}