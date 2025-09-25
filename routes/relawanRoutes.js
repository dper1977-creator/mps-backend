const express = require('express');
const router = express.Router();
const relawanController = require('../controllers/relawanController');

// Routes untuk relawan
router.get('/', relawanController.getAllRelawan);
router.get('/team', relawanController.getRelawanByTeam);
router.get('/:id', relawanController.getRelawanById);
router.post('/', relawanController.createRelawan);
router.put('/:id', relawanController.updateRelawan);
router.delete('/:id', relawanController.deleteRelawan);

module.exports = router;