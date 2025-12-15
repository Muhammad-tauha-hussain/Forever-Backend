import express, { request } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { mongodbConnection } from './config/mongodbConnection.js'
import { connectCloudinary } from './config/cloudinary.js'
import { userRoute } from './routes/userRoute.js'
import { productRoute } from './routes/productRoute.js'


const app = express()
dotenv.config()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())
mongodbConnection()
connectCloudinary()


app.use('/api/user', userRoute)
app.use('/api/product', productRoute)

app.get('/', (request, response)=> {
    response.send("Hello from the backend!")
})

app.listen(PORT, ()=>{
    console.log("server is running on PORT:" + PORT);
    
})