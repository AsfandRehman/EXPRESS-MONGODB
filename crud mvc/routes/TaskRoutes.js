const express = require('express')
const router = express.Router();
const taskControllers = require('../controllers/taskControllers');

router.get('/products', taskControllers.getAllProducts);
router.get('/product/:id', taskControllers.getProductById);
router.post('/product', taskControllers.addProduct);
router.delete('/product/:id', taskControllers.deleteProduct);
router.put('/product/:id', taskControllers.updateProduct);

module.exports = router;