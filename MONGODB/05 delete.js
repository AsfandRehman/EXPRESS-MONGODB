

// delete first object with status: "A"
db.Inventory.deleteOne( { status: "A" } )


// delete all objects with status: "A"
db.Inventory.deleteMany( { status: "A" } )

// delete all objects
db.Inventory.deleteMany({})