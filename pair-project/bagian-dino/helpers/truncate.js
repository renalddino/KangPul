// Potong teks panjang untuk kartu: "Teks panjang sekali..." 
function truncate(teks, batas = 80) {
  if (!teks) return '';
  return teks.length > batas ? teks.slice(0, batas).trimEnd() + '...' : teks;
}

module.exports = truncate;
