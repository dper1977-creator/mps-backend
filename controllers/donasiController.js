const Donasi = require('../models/donasiModel');

const donasiController = {
    getAllDonasi: (req, res) => {
        Donasi.getAll((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    getDonasiById: (req, res) => {
        const id = req.params.id;
        Donasi.getById(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) return res.status(404).json({ message: 'Donasi not found' });
            res.json(results[0]);
        });
    },

    createDonasi: (req, res) => {
        const data = req.body;
        Donasi.create(data, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Donasi created', id: results.insertId });
        });
    },

    updateDonasi: (req, res) => {
        const id = req.params.id;
        const data = req.body;
        Donasi.update(id, data, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Donasi not found' });
            res.json({ message: 'Donasi updated' });
        });
    },

    deleteDonasi: (req, res) => {
        const id = req.params.id;
        Donasi.delete(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Donasi not found' });
            res.json({ message: 'Donasi deleted' });
        });
    },

    getTotalByJenis: (req, res) => {
        Donasi.getTotalByJenis((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    getTopDonors: (req, res) => {
        const limit = req.query.limit || 5;
        Donasi.getTopDonors(limit, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    },

    searchDonasiByName: (req, res) => {
        const name = req.query.name;
        if (!name) return res.status(400).json({ message: 'Name parameter is required' });

        Donasi.searchByName(name, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    }
};

module.exports = donasiController;