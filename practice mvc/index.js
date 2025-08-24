const express = require('express');
const router  = require('./routers/TaskRoutes');
const cors = require('cors');
const mongo = require('./db.js');
const app = express();

const port = 3000;
app.use(express.json())
app.use(cors());

app.use('/api', router)


mongo()

app.listen(port, ()=> {
    console.log(`Example app listening on port ${port}`)
})