
const mongoose = require("mongoose")
require("dotenv").config()

const routes = require('./routes/TaskRoutes')

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // Enable CORS
const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("mongodb connected"))
.catch((err)=> console.log(err))

app.use("/api",routes)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// mongodb+srv://Asfand:54321@cluster0.hbttq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0