import express from "express"
import authRoutes from "./routes/auth-route"
import transferRoutes from "./routes/transfer-points"

const app = express()

app.use(express.json())

app.use("/auth", authRoutes)
app.use("/transfer", transferRoutes)

app.listen(3000, () => {
  console.log("Server running on port 3000")
})