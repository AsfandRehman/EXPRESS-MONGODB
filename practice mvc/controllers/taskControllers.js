const taskModels = require('../model/taskModels');

module.exports.getTask = async (req, res) => {
    const tasks = await taskModels.find();
    res.send(tasks);
}

module.exports.saveTask = async (req,res)=>{
    //    for mongodb
        const {name, classname} = req.body
        taskModels.create({name, classname})
        .then((data)=>{
            console.log("save successfully")
            res.status(201).send(data);
       
        }).catch((err)=>{
            console.log(err);
            res.send({error:err, msg: "something went wrong"})
        })
};

module.exports.updateTask = async (req, res)=> {
    const {id} = req.params;
    const {name, classname} = req.body;
    taskModels.findByIdAndUpdate(id, {name, classname})
    .then(()=> {
        res.send("updated successfully")
    })
    .catch((error)=> {
        console.log(error);
        res.send({error: error, msg: "something went wrong"})
    })
}

module.exports.deleteTask = async (req, res)=> {
    const {id} = req.params;
    taskModels.findByIdAndDelete(id)
    .then(()=> {
        res.send("deleted successfully")
    })
    .catch((error)=> {
        console.log(error);
        res.send({error: error, msg: "something went wrong"})
    })
}