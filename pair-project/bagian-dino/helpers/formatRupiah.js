// 50000 -> "Rp 50.000"
function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return 'Rp ' + nilai.toLocaleString('id-ID');
}

module.exports = formatRupiah;
