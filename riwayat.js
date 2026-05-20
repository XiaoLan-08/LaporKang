const container = document.getElementById("riwayatContainer");
const data = JSON.parse(localStorage.getItem("laporan")) || [];

if (data.length === 0) {
  container.innerHTML = "<p style='text-align:center'>Belum ada laporan.</p>";
} else {
  data.forEach(laporan => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${laporan.judul}</h3>
      <p><strong>Pelapor:</strong> ${laporan.nama}</p>
      <p>${laporan.isi}</p>
      <small>📅 ${laporan.tanggal}</small>
    `;
    container.appendChild(div);
  });
}

function hapusRiwayat() {
  if (confirm("Yakin ingin menghapus semua riwayat laporan?")) {
    localStorage.removeItem("laporan");
    location.reload();
  }
}

