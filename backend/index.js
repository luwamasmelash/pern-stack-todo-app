import dotenv from 'dotenv'
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

import express from 'express'
import todoRoutes from './routes/todos.js'
import cors from 'cors'

const PORT = process.env.PORT || 5000


const app = express()
app.use(cors())
app.use(express.json())
app.use('/todos', todoRoutes)

app.listen(PORT, () => {
    console.log(`Server started at port: ${PORT}`)
})