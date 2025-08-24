

// sort by ascending order
db.Inventory.find().sort({qty: 1})

// sort by descending order
db.Inventory.find().sort({qty: -1})

// skips first 1 document and then returns the next documents
db.Inventory.find().skip(1)

// skips first 2 documents and then returns the next documents
db.Inventory.find().skip(2)

// limit the number of documents and displays only first 2 documents
db.Inventory.find().limit(2)