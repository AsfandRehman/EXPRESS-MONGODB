
// npm i express-status-monitor
// const statusMonitor = require('express-status-monitor')();
// app.use(statusMonitor);

const express = require('express')
const cors = require("cors");
const mongoose = require('mongoose');
const router = require('./routes/TaskRoutes');
const statusMonitor = require('express-status-monitor')();


connectToMongo()

const app = express();
app.use(express.json());
app.use(cors());
app.use(statusMonitor);
app.use(router)


let PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`app is running on ${PORT}`);
});


async function connectToMongo() {
    try {
      await mongoose.connect('mongodb://localhost:27017'); // URI COPIED FROM MONGO COMPASS
      console.log("Connected to MongoDB successfully!");
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error);
    }
  }