const router = require('express').Router();
const { auth, adminOnly } = require('../middleware/auth');
const { getTechnicians, toggleAvailability } = require('../controllers/technicianController');

router.get('/', auth, getTechnicians);
router.put('/:id/availability', auth, adminOnly, toggleAvailability);

module.exports = router;
