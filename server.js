require("dotenv").config()
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")

const connectDB = require("./config/db.js")
const authRouter = require("./routes/auth.routes.js")
const morgan = require("morgan")

// connect to db
connectDB()

const app = express()

const port = process.env.PORT || 5488

// Middleware
app.use(express.json({ limit: "10mb" }))
app.use(morgan((format = "dev")))
app.use(cookieParser())

// handle routes
app.use("/api/auth", authRouter)
// app.use("/api/products", authRouter)

app.listen(port, () => {
	console.log(`Server is running on port http://localhost:${port}`)
})
