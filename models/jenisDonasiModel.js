const db = require('../config/database');

const JenisDonasi = {
    getAll: (callback) => {
        db.query('SELECT * FROM jenis_donasi', callback);
    },
    getById: (id, callback) => {
        db.query('SELECT * FROM jenis_donasi WHERE id_jenis = ?', [id], callback);
    }
};

module.exports = JenisDonasi;