const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Client = require('../models/Client');

router.get('/', async (req, res) => {
    try {
        const orders = await Order.findAll({ include: [{ model: Client, as: 'client' }] });
        res.json(orders);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id, { include: [{ model: Client, as: 'client' }] });
        if (!order) return res.status(404).json({ message: "Commande non trouvée" });
        res.json(order);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { client_id, date, total } = req.body;
        const order = await Order.create({ client_id, date, total });
        res.status(201).json(order);
    } catch (err) { res.status(400).json({ message: "Erreur lors de la création" }); }
});

router.put('/:id', async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: "Commande non trouvée" });
        await order.update(req.body);
        res.json(order);
    } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        await Order.destroy({ where: { id: req.params.id } });
        res.status(204).send();
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;