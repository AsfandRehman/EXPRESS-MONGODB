const mongoose = require('mongoose');

const TaskModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    classname: {
        type: String,
        required: true
    },
})

module.exports = mongoose.model('models', TaskModel);