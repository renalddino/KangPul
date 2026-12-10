// Penjaga pintu: dipasang di route yang butuh login / role tertentu
const pesan = (teks) => encodeURIComponent(teks);

function isLoggedIn(req, res, next) {
  if (req.session.user) return next();
  res.redirect(`/login?type=error&msg=${pesan('Silakan login terlebih dahulu')}`);
}

function isSeller(req, res, next) {
  if (req.session.user.role === 'seller') return next();
  res.redirect(`/services?type=error&msg=${pesan('Halaman ini khusus seller')}`);
}

function isBuyer(req, res, next) {
  if (req.session.user.role === 'buyer') return next();
  res.redirect(`/services?type=error&msg=${pesan('Fitur booking khusus buyer')}`);
}

module.exports = { isLoggedIn, isSeller, isBuyer };
