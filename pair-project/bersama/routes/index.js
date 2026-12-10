const router = require('express').Router();
const AuthController = require('../controllers/authController');
const { isLoggedIn } = require('../middlewares/auth');

router.get('/', AuthController.landing);
router.get('/register', AuthController.registerForm);
router.post('/register', AuthController.register);
router.get('/login', AuthController.loginForm);
router.post('/login', AuthController.login);
router.get('/logout', AuthController.logout);
router.get('/profile', isLoggedIn, AuthController.profile);
router.post('/profile', isLoggedIn, AuthController.updateProfile);

router.use('/services', require('./services'));
router.use('/bookings', require('./bookings'));

module.exports = router;
