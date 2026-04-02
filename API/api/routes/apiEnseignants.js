const express = require('express');
const router = express.Router();
const Enseignant = require('../models/Enseignant');

// ---------------------
// Ajouter un enseignant
// ---------------------
router.post('/', async (req, res) => {
    try {
        const { nom, prenom, phone, adresse, dob } = req.body;
        const enseignant = await Enseignant.create({
            nom,
            prenom,
            phone,
            adresse,
            dob: new Date(dob)
        });
        res.status(201).json(enseignant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Liste de tous les enseignants
// ---------------------
router.get('/', async (req, res) => {
    try {
        const enseignants = await Enseignant.findAll();
        res.json(enseignants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Obtenir un enseignant par ID
// ---------------------
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) return res.status(400).json({ message: 'ID invalide' });

        const enseignant = await Enseignant.findByPk(id);
        if (!enseignant) return res.status(404).json({ message: 'Enseignant non trouvé' });

        res.json(enseignant);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Modifier un enseignant
// ---------------------
router.put('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { nom, prenom, phone, adresse, dob } = req.body;

        const enseignant = await Enseignant.findByPk(id);
        if (!enseignant) return res.status(404).json({ message: 'Enseignant non trouvé' });

        await enseignant.update({
            nom,
            prenom,
            phone,
            adresse,
            dob: dob ? new Date(dob) : enseignant.dob
        });

        res.json(enseignant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Supprimer un enseignant
// ---------------------
router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const enseignant = await Enseignant.findByPk(id);
        if (!enseignant) return res.status(404).json({ message: 'Enseignant non trouvé' });

        await enseignant.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;