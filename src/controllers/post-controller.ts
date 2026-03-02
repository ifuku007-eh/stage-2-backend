import { Request, Response } from "express"
import { posts, Post } from "../models/post-model"

export const getAllPosts = (req: Request, res: Response) => {
  res.json(posts)
}

export const getPostById = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const post = posts.find(p => p.id === id)

  if (!post) {
    return res.status(404).json({ message: "Post not found" })
  }

  res.json(post)
}

export const createPost = (req: Request, res: Response) => {
  const { title, content, author } = req.body

  const newPost: Post = {
    id: posts.length + 1,
    title,
    content,
    author
  }

  posts.push(newPost)

  res.status(201).json(newPost)
}

export const updatePost = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const post = posts.find(p => p.id === id)

  if (!post) {
    return res.status(404).json({ message: "Post not found" })
  }

  post.title = req.body.title || post.title
  post.content = req.body.content || post.content
  post.author = req.body.author || post.author

  res.json(post)
}

export const deletePost = (req: Request, res: Response) => {
  const index = posts.findIndex(p => p.id === Number(req.params.id))

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" })
  }

  posts.splice(index, 1)

  res.json({ message: "Post deleted" })
}