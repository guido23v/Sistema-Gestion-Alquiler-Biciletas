const express = require('express');
const router = express.Router();
const controller = require('../controllers/alquilerController');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.patch('/:id/finalizar', controller.finalizar);
router.delete('/:id', controller.remove);

module.exports = router;
