const router = require('express').Router()
const Controller = require('../controller/controller')
const userRouter = require('./user')
const serviceRouter = require('./service')
const bookingRouter = require('./booking')

router.get('/', Controller.home)
router.use('/', userRouter)
router.use('/services', serviceRouter)
router.use('/bookings', bookingRouter)

module.exports = router
