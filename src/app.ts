import express from "express"
import userRoute from "./routes/user-route"
import productRoute from "./routes/product-route"
import orderRoute from "./routes/order-route"
import supplierRoutes from "./routes/supplier-route"

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/users", userRoute)
app.use("/products", productRoute)
app.use("/orders", orderRoute)
app.use("/suppliers", supplierRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})