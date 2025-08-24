

// fetch all data from mongo db

db.Inventory.find();

// fetch the specific data from mongo db

db.Inventory.find({qty: 25});

db.Inventory.find( { tags: { $in: ["red", "blank"] } } )


// AND operator
db.Inventory.find( { qty: { $lt: 50 } } )

// OR operator
db.Inventory.find( { $or: [ { qty: { $lt: 30 } }, { item: "yes" } ] } )

// find only one data
db.Inventory.findOne({qty: 25});