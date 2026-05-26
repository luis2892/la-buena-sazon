const router = require('express').Router();
const ctrl = require('../controllers/reservationController');
const auth = require('../middleware/auth');

router.post('/', ctrl.create);
router.get('/', auth, ctrl.getAll);
router.put('/:id', auth, ctrl.updateStatus);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
