import express from "express"
import userRoute from "./routes/user-route"
import postRoute from "./routes/post-route"

const app = express()

app.use(express.json())

app.use("/users", userRoute)
app.use("/posts", postRoute)

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
})