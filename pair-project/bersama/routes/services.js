const router = require('express').Router();
const ServiceController = require('../controllers/serviceController');
const BookingController = require('../controllers/bookingController');
const { isLoggedIn, isSeller, isBuyer } = require('../middlewares/auth');

router.get('/', ServiceController.list);

// route statis (/manage, /add) HARUS di atas /:id supaya tidak dianggap sebagai id
router.get('/manage', isLoggedIn, isSeller, ServiceController.manage);
router.get('/add', isLoggedIn, isSeller, ServiceController.addForm);
router.post('/add', isLoggedIn, isSeller, ServiceController.add);

router.get('/:id', ServiceController.detail);
router.get('/:id/edit', isLoggedIn, isSeller, ServiceController.editForm);
router.post('/:id/edit', isLoggedIn, isSeller, ServiceController.update);
router.post('/:id/delete', isLoggedIn, isSeller, ServiceController.delete);
router.post('/:id/book', isLoggedIn, isBuyer, BookingController.create);

module.exports = router;
