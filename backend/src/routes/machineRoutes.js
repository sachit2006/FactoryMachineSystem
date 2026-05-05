const router = require('express').Router();
const { auth, adminOnly } = require('../middleware/auth');
const { getMachines, getMachine, createMachine, updateHealth, getHealthLogs } = require('../controllers/machineController');

router.get('/', auth, getMachines);
router.get('/:id', auth, getMachine);
router.post('/', auth, adminOnly, createMachine);
router.post('/:id/health', auth, updateHealth);
router.get('/:id/health', auth, getHealthLogs);

module.exports = router;
