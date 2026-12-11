const router = require('express').Router()
const UserController = require('../controller/userController')
const {isLogin} = require('../middleware/auth')

router.get('/register', UserController.getRegister)
router.post('/register', UserController.postRegister)

router.get('/login', UserController.getLogin)
router.post('/login', UserController.postLogin)

router.get('/logout', UserController.logout)

router.get('/profile', isLogin, UserController.getProfile)
router.post('/profile', isLogin, UserController.postProfile)

module.exports = router
