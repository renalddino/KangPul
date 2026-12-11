const router = require('express').Router()
const ServiceController = require('../controller/serviceController')
const {isLogin, isSeller} = require('../middleware/auth')

router.get('/', ServiceController.list)
router.get('/manage', isLogin, isSeller, ServiceController.manage)

router.get('/add', isLogin, isSeller, ServiceController.getAdd)
router.post('/add', isLogin, isSeller, ServiceController.postAdd)

router.get('/:serviceId', ServiceController.detail)

router.get('/:serviceId/edit', isLogin, isSeller, ServiceController.getEdit)
router.post('/:serviceId/edit', isLogin, isSeller, ServiceController.postEdit)

router.post('/:serviceId/delete', isLogin, isSeller, ServiceController.delete)

module.exports = router
