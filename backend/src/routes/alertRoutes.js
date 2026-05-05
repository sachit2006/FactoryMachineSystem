const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { getAlerts, acknowledgeAlert, resolveAlert } = require('../controllers/alertController');

router.get('/', auth, getAlerts);
router.put('/:id/acknowledge', auth, acknowledgeAlert);
router.put('/:id/resolve', auth, resolveAlert);

module.exports = router;
