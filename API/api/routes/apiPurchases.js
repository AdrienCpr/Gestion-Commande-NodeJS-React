const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');
const Product = require('../models/Product');

router.get('/', async (req, res) => {
    try {
        const purchases = await Purchase.findAll({ include: [{ model: Product, as: 'product' }] });
        res.json(purchases);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { product_id, quantity, purchase_price, date } = req.body;
        const purchase = await Purchase.create({ product_id, quantity, purchase_price, date });
        res.status(201).json(purchase);
    } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await Purchase.destroy({ where: { id: req.params.id } });
        res.status(204).send();
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;