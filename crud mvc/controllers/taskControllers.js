const productModel = require('../models/taskModels');

module.exports.getAllProducts = async (req, res) => {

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
}

module.exports.getProductById = async (req, res) => {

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
}

module.exports.addProduct = async (req, res) => {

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
}

module.exports.deleteProduct = async (req, res) => {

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
}

module.exports.updateProduct = async (req, res) => {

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
}