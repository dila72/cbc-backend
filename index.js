import express from 'express';
import mongoose from 'mongoose';
import userRouter from './routes/userRouter.js';
import jwt from 'jsonwebtoken';
import productRouter from './routes/productRouter.js';
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();


const app = express();

app.use(cors())

app.use(express.json());

app.use(
   (req,res,next)=>{
       let token = req.header("Authorization")

        if(token != null){
            token = token.replace("Bearer ","") //remove the bearer word from the token
            console.log(token)
            //decode the token
            jwt.verify(token,process.env.JWT_SECRET,(err, decoded)=>{  
                if(decoded == null){
                    res.json({
                        message: "invalid token please login again"
                    })
                    return
                }else{
                    req.user = decoded
                }
                
                   
            })
        }
        next()   //pass the details to the relevant route

    }
)

const connectionString = process.env.MONGO_URI;

mongoose.connect(connectionString).then(() => {
    console.log("Database connected successfully");
}
).catch(()=> {
    console.log("Database connection failed");
}
)


app.use("/api/users",userRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);



app.listen(5000, () => {
    console.log("Server is started on port 5000");
})

