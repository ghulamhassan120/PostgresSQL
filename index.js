import 'dotenv/config'
import express from "express"
import { connectDb, sequelize } from "./config/db.js";
import { authRouter } from './routes/auth.js';
const app=express()

app.use(express.json());
connectDb()
app.get('/', (req, res) => {
  res.json({ message: 'Server chal raha hai!' });
});


sequelize.sync()
app.use("/user",authRouter)


const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log("Server is running PORT 4000")
})