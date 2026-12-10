// Date / "2026-12-10" -> "10 Desember 2026"
function formatDate(tanggal) {
  if (!tanggal) return '-';
  // DATEONLY datang sebagai string "YYYY-MM-DD"; tambah jam supaya tidak bergeser zona waktu
  const date = new Date(String(tanggal).length === 10 ? `${tanggal}T00:00:00` : tanggal);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

module.exports = formatDate;
