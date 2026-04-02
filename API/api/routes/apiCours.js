const express = require('express');
const router = express.Router();
const Cours = require('../models/Cours');
const Enseignant = require('../models/Enseignant'); // Import nécessaire pour l'include

// ---------------------
// Ajouter un cours
// ---------------------
router.post('/', async (req, res) => {
    try {
        const { nom, id_enseignant } = req.body;
        const cours = await Cours.create({ nom, id_enseignant });
        res.status(201).json(cours);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Liste de tous les cours
// ---------------------
router.get('/', async (req, res) => {
    try {
        const cours = await Cours.findAll({
            include: [{ model: Enseignant, as: 'enseignant' }] // Jointure automatique
        });
        res.json(cours);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Obtenir un cours par ID
// ---------------------
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const cours = await Cours.findByPk(id, {
            include: [{ model: Enseignant, as: 'enseignant' }]
        });
        if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });

        res.json(cours);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---------------------
// Modifier un cours
// ---------------------
router.put('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { nom, id_enseignant } = req.body;

        const cours = await Cours.findByPk(id);
        if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });

        await cours.update({ nom, id_enseignant });
        res.json(cours);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// ---------------------
// Supprimer un cours
// ---------------------
router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const cours = await Cours.findByPk(id);
        if (!cours) return res.status(404).json({ message: 'Cours non trouvé' });

        await cours.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;