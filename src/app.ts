import express from "express"
import cors from "cors"
import rateLimit from "express-rate-limit"

import authRoutes from "./routes/auth-route"
import uploadRoutes from "./routes/upload-route"
import productRoutes from "./routes/product-route"

const app = express()

app.use(express.json())

// CORS
app.use(cors({
  origin: "http://localhost:3000"
}))

// Rate Limit
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10
})

app.use(limiter)

// ROUTES
app.use("/auth", authRoutes)
app.use("/upload", uploadRoutes)
app.use("/product", productRoutes)

// STATIC FILE (biar gambar bisa diakses)
app.use("/uploads", express.static("uploads"))

app.listen(3000, () => {
  console.log("Server running on port 3000")
})