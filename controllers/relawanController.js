const Relawan = require('../models/relawanModel');

const relawanController = {
    getAllRelawan: (req, res) => {
        Relawan.getAll((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    getRelawanById: (req, res) => {
        const id = req.params.id;
        Relawan.getById(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) return res.status(404).json({ message: 'Relawan not found' });
            res.json(results[0]);
        });
    },

    createRelawan: (req, res) => {
        const data = req.body;
        Relawan.create(data, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Relawan created', id: results.insertId });
        });
    },

    updateRelawan: (req, res) => {
        const id = req.params.id;
        const data = req.body;
        Relawan.update(id, data, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Relawan not found' });
            res.json({ message: 'Relawan updated' });
        });
    },

    deleteRelawan: (req, res) => {
        const id = req.params.id;
        Relawan.delete(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Relawan not found' });
            res.json({ message: 'Relawan deleted' });
        });
    },

    getRelawanByTeam: (req, res) => {
        Relawan.getByTeam((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    }
};

module.exports = relawanController;