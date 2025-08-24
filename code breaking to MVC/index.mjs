import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./config/db.js";

const app = express();
const port = process.env.PORT || 3000;
const dbURI = "mongodb+srv://Asfand:54321@cluster0.hbttq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Middleware
app.use(express.json());
app.use(cors());

// Connect to the database
connectDB(dbURI);

// Routes
app.use("/api", userRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
