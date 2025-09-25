const express = require('express');
const router = express.Router();
const donasiController = require('../controllers/donasiController');

// Routes untuk donasi
router.get('/', donasiController.getAllDonasi);
router.get('/stats', donasiController.getTotalByJenis);
router.get('/top', donasiController.getTopDonors);
router.get('/search', donasiController.searchDonasiByName);
router.get('/:id', donasiController.getDonasiById);
router.post('/', donasiController.createDonasi);
router.put('/:id', donasiController.updateDonasi);
router.delete('/:id', donasiController.deleteDonasi);

module.exports = router;