const express = require('express');
const session = require('express-session');
const path = require('path');
const routes = require('./routes');
const formatRupiah = require('../bagian-dino/helpers/formatRupiah');
const formatDate = require('../bagian-dino/helpers/formatDate');
const truncate = require('../bagian-dino/helpers/truncate');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', [path.join(__dirname, 'views'), path.join(__dirname, '../bagian-dino/views')]);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'kang-pukul-rahasia-dev',
  resave: false,
  saveUninitialized: false
}));

// helper bisa dipanggil langsung di semua file .ejs
app.locals.formatRupiah = formatRupiah;
app.locals.formatDate = formatDate;
app.locals.truncate = truncate;

// data yang tersedia di semua view: user login + notifikasi dari query string
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.msg = req.query.msg || null;
  res.locals.msgType = req.query.type === 'error' ? 'error' : 'success';
  next();
});

app.use(routes);

app.use((req, res) => {
  res.status(404).render('error', { title: 'Halaman tidak ditemukan', message: 'Alamat yang kamu buka tidak ada.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Terjadi kesalahan', message: err.message });
});

app.listen(PORT, () => console.log(`Kang Pukul jalan di http://localhost:${PORT}`));
