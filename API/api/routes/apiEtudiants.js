const express = require('express');
const router = express.Router();
const Etudiant = require('../models/Etudiant'); // modèle Sequelize

// ---------------------
// Ajouter un étudiant
// ---------------------
router.post('/', async (req, res) => {
    try {
        const { nom, prenom, adresse, dob, phone } = req.body;

        const etudiant = await Etudiant.create({
            nom,
            prenom,
            adresse,
            dob: new Date(dob), // convertit en Date si nécessaire
            phone,
        });

        res.status(201).json(etudiant);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Liste de tous les étudiants
// ---------------------
router.get('/', async (req, res) => {
    try {
        const etudiants = await Etudiant.findAll();
        res.json(etudiants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Obtenir un étudiant par ID
// ---------------------
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) return res.status(400).json({ message: 'ID invalide' });

        const etudiant = await Etudiant.findByPk(id);
        if (!etudiant) return res.status(404).json({ message: 'Étudiant non trouvé' });

        res.json(etudiant);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Modifier un étudiant
// ---------------------
router.put('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) return res.status(400).json({ message: 'ID invalide' });

        const { nom, prenom, adresse, dob, phone } = req.body;

        const etudiant = await Etudiant.findByPk(id);
        if (!etudiant) return res.status(404).json({ message: 'Étudiant non trouvé' });

        await etudiant.update({
            nom,
            prenom,
            adresse,
            dob: new Date(dob),
            phone,
        });

        res.json(etudiant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Supprimer un étudiant
// ---------------------
router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) return res.status(400).json({ message: 'ID invalide' });

        const etudiant = await Etudiant.findByPk(id);
        if (!etudiant) return res.status(404).json({ message: 'Étudiant non trouvé' });

        await etudiant.destroy();
        res.status(204).send(); // Pas de contenu
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;