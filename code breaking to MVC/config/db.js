import mongoose from "mongoose";

const connectDB = (dbURI) => {
    mongoose.connect(dbURI);

    mongoose.connection.on("connected", () => {
        console.log("Mongoose is connected.");
    });

    mongoose.connection.on("disconnected", () => {
        console.log("Mongoose is disconnected.");
        process.exit(1);
    });

    mongoose.connection.on("error", (err) => {
        console.error("Mongoose connection error:", err);
        process.exit(1);
    });

    process.on("SIGINT", () => {
        console.log("App is terminating.");
        mongoose.connection.close(() => {
            console.log("Mongoose default connection closed.");
            process.exit(0);
        });
    });
};

export default connectDB;

