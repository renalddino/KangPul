// Ubah error Sequelize menjadi array pesan sederhana untuk ditampilkan di halaman
function parseErrors(err) {
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return err.errors.map((e) => e.message);
  }
  return null; // bukan error validasi -> biar dilempar ke error handler
}

module.exports = parseErrors;
