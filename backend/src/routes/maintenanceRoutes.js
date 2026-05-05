const router = require('express').Router();
const { auth, adminOnly } = require('../middleware/auth');
const { getTasks, createTask, updateTaskStatus } = require('../controllers/maintenanceController');

router.get('/', auth, getTasks);
router.post('/', auth, adminOnly, createTask);
router.put('/:id/status', auth, updateTaskStatus);

module.exports = router;
