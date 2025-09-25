const db = require('../config/database');

const Donasi = {
    getAll: (callback) => {
        const query = `
      SELECT d.no, d.nama, d.alamat, d.no_hp, d.nominal, j.nama_jenis 
      FROM donasi d 
      JOIN jenis_donasi j ON d.id_jenis = j.id_jenis
    `;
        db.query(query, callback);
    },
    getById: (id, callback) => {
        const query = `
      SELECT d.no, d.nama, d.alamat, d.no_hp, d.nominal, j.nama_jenis 
      FROM donasi d 
      JOIN jenis_donasi j ON d.id_jenis = j.id_jenis 
      WHERE d.no = ?
    `;
        db.query(query, [id], callback);
    },
    create: (data, callback) => {
        db.query('INSERT INTO donasi SET ?', data, callback);
    },
    update: (id, data, callback) => {
        db.query('UPDATE donasi SET ? WHERE no = ?', [data, id], callback);
    },
    delete: (id, callback) => {
        db.query('DELETE FROM donasi WHERE no = ?', [id], callback);
    },
    getTotalByJenis: (callback) => {
        const query = `
      SELECT j.nama_jenis, COUNT(d.no) as jumlah_donasi, 
             SUM(d.nominal) as total_nominal, AVG(d.nominal) as rata_rata
      FROM donasi d
      JOIN jenis_donasi j ON d.id_jenis = j.id_jenis
      GROUP BY j.nama_jenis
      ORDER BY total_nominal DESC
    `;
        db.query(query, callback);
    },
    getTopDonors: (limit, callback) => {
        const query = `
      SELECT d.nama, d.no_hp, j.nama_jenis, d.nominal
      FROM donasi d
      JOIN jenis_donasi j ON d.id_jenis = j.id_jenis
      ORDER BY d.nominal DESC
      LIMIT ?
    `;
        db.query(query, [limit], callback);
    },
    searchByName: (name, callback) => {
        const query = `
      SELECT d.no, d.nama, d.alamat, j.nama_jenis, d.nominal
      FROM donasi d
      JOIN jenis_donasi j ON d.id_jenis = j.id_jenis
      WHERE d.nama LIKE ?
    `;
        db.query(query, [`%${name}%`], callback);
    }
};

module.exports = Donasi;