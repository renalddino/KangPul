const router = require('express').Router()
const BookingController = require('../controller/bookingController')
const {isLogin, isSeller, isBuyer} = require('../middleware/auth')

router.get('/', isLogin, BookingController.list)
router.post('/add/:serviceId', isLogin, isBuyer, BookingController.postAdd)
router.get('/:bookingId/ticket', isLogin, BookingController.ticket)
router.post('/:bookingId/confirm', isLogin, isSeller, BookingController.confirm)

module.exports = router
