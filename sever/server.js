express =require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();
const auth = require("./src/routers/route");
const todoRoutes = require("./src/routers/todoRoute");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;

 
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(cookieParser());
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully!");
  } catch (error) {
   console.log("Mongo URI exists:", !!process.env.MONGO_URI);
    console.error("MongoDB connection error:", error.message);
  }
}; 
connectDB();



app.use(express.json());

app.use("/api/auth", auth);    
app.use("/api/todos", todoRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
