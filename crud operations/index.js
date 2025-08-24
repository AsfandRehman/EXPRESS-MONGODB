
// npm i express-status-monitor
// const statusMonitor = require('express-status-monitor')();
// app.use(statusMonitor);

const express = require('express')
const cors = require("cors");
const mongoose = require('mongoose');
const statusMonitor = require('express-status-monitor')();


connectToMongo()

const app = express();
app.use(express.json());
app.use(cors());
app.use(statusMonitor);


const productSchema = new mongoose.Schema({
    productName: String,
    productPrice: Number,
    currencyCode: String,
    numberOfSale: Number,
    rating: Number,
    isFreeShipping: Boolean,
    shopName: String,
    createdOn: { type: Date, default: Date.now },
});
const productModel = mongoose.model('Product', productSchema);

app.get("/products", async (req, res) => {

    let result = await productModel
        .find({})
        .exec()
        .catch(e => {
            console.log("error in db: ", e);
            res.status(500).send({ message: "error in getting all products" });
            return
        })

    res.send({
        message: "all products success ",
        data: result
    });
});

app.get("/product/:id", async (req, res) => {

    let result = await productModel
        .findOne({_id: req.params.id})
        .exec()
        .catch(e => {
            console.log("error in db: ", e);
            res.status(500).send({ message: "error in getting all products" });
            return
        })

    res.send({
        message: "all products success ",
        data: result
    });
});

app.post("/product", async (req, res) => {

    let body = req.body;

    if (
        !body.productName
        || !body.productPrice
        || !body.currencyCode
        || !body.numberOfSale
        || !body.rating
        || !body.isFreeShipping
        || !body.shopName
    ) {

        res.status(400).send({
            message: `required field missing, all fields are required: 
            productName
            productPrice
            currencyCode
            numberOfSale
            rating
            isFreeShipping
            shopName`
        })
        return;
    }

    let result = await productModel.create({

        productName: body.productName,
        productPrice: body.productPrice,
        currencyCode: body.currencyCode,
        numberOfSale: body.numberOfSale,
        rating: body.rating,
        isFreeShipping: body.isFreeShipping,
        shopName: body.shopName,

    }).catch(e => {
        console.log("error in db: ", e);
        res.status(500).send({ message: "db error in saving product" });
    })

    console.log("result: ", result);
    res.send({ message: "product is added in database" });
});

app.delete("/product/:id", async (req, res) => {

    let _id = req.params.id;

    try {
        const result = await productModel.findByIdAndDelete(_id);
        console.log("Deleted product: ", result);
        res.send({
            message: "deleted"
        });
        return;

    } catch (err) {
        console.log(err)
        res.status(500).send({
            message: "db error"
        })
    }
})

app.put("/product/:id", async (req, res) => {

    let _id = req.params.id;
    let body = req.body;

    try {
        const result = await productModel.findByIdAndUpdate(_id, body);
        console.log("updated product: ", result);
        res.send({
            message: "updated"
        });
        return;

    } catch (err) {
        console.log(err)
        res.status(500).send({
            message: "db error"
        })
    }
})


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