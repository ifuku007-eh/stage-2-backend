export interface Post {
  id: number
  title: string
  content: string
  author: string
}

export let posts: Post[] = [
  {
    id: 1,
    title: "Belajar TypeScript",
    content: "TypeScript itu lebih aman dari JavaScript",
    author: "Admin"
  }
]