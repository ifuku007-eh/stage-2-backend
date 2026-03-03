import express from "express"
import userRoute from "./routes/user-route"
import productRoute from "./routes/product-route"
import orderRoute from "./routes/order-route"

const app = express()

app.use(express.json())

app.use("/users", userRoute)
app.use("/products", productRoute)
app.use("/orders", orderRoute)

app.listen(3000, () => {
  console.log("Mini Store API running on http://localhost:3000")
})