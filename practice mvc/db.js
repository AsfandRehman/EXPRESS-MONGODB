const mongoose = require('mongoose')

const mongo = ()=> {
    mongoose.connect('mongodb+srv://Asfand:54321@cluster0.hbttq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => {
        console.log('Connected to MongoDB')
    })
        .catch((err) => {
        console.log(err);
    })
}

    module.exports = mongo;