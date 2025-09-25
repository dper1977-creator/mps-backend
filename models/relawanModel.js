const db = require('../config/database');

const Relawan = {
    getAll: (callback) => {
        db.query('SELECT * FROM relawan', callback);
    },
    getById: (id, callback) => {
        db.query('SELECT * FROM relawan WHERE id_relawan = ?', [id], callback);
    },
    create: (data, callback) => {
        db.query('INSERT INTO relawan SET ?', data, callback);
    },
    update: (id, data, callback) => {
        db.query('UPDATE relawan SET ? WHERE id_relawan = ?', [data, id], callback);
    },
    delete: (id, callback) => {
        db.query('DELETE FROM relawan WHERE id_relawan = ?', [id], callback);
    },
    getByTeam: (callback) => {
        const query = `
      SELECT keterangan AS tim, COUNT(id_relawan) AS jumlah_relawan, 
             GROUP_CONCAT(nama_relawan SEPARATOR ', ') AS daftar_relawan
      FROM relawan
      GROUP BY keterangan
      ORDER BY jumlah_relawan DESC
    `;
        db.query(query, callback);
    }
};

module.exports = Relawan;