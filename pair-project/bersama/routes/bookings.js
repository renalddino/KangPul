'use strict';
const router = require('express').Router();
const BookingController = require('../controllers/bookingController');
const { isLoggedIn, isBuyer } = require('../middlewares/auth');
router.use(isLoggedIn, isBuyer);
router.get('/', BookingController.list);
router.post('/:id/:action', BookingController.updateStatus);
module.exports = router;
