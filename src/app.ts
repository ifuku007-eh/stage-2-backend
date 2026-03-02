import express from "express"
import productRoute from "./routes/product-route"
import orderRoute from "./routes/order-route"

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/products", productRoute)
app.use("/orders", orderRoute)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})