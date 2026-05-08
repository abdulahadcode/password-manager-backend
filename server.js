// server.js
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import passwordRoutes from "./routes/passwords.js";

dotenv.config();

const app = express();


app.use(cors({
  origin: [
    "http://localhost:5173",
    // "https://your-frontend.vercel.app" // add later
  ],
  credentials: true
}));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/passwords", passwordRoutes);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));



app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});




// {
//   "email": "test@gmail.com",
//   "password": "123456"
// }
// {
//   "email": "ahad@gmail.com",
//   "password": "5678910"
// }