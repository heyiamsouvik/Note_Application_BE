import express from "express";
import cors from "cors";
import connectToMongoDB from "./database/db.js";
import authRouter from "./routes/auth.js";
import noteRouter from "./routes/note.js";
import middleware from "./middleware/middleware.js";
import dotenv from "dotenv";

// Load env variables
dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.FE_URL,
    credentials: true,
  })
);



app.use("/api/auth", authRouter);
app.use("/api/note", middleware, noteRouter);

app.get("/",(req,res)=>{
  res.json(
    {
    message: "hello world"
  }
  )
})


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server is running at port ${PORT}`);
});
