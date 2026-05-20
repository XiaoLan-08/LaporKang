const form = document.getElementById("formLapor");
const popup = document.getElementById("popup");
const isi = document.getElementById("isi");
const counter = document.getElementById("counter");

isi.addEventListener("input", () => {
  counter.textContent = isi.value.length + " / 300";
});

form.addEventListener("submit", function(e) {
  e.preventDefault(); // POP UP MUNCUL SETELAH KIRIM

  const nama = document.getElementById("nama").value;
  const judul = document.getElementById("judul").value;
  const isiLaporan = isi.value;

  const waktu = new Date();
  const waktuKirim = waktu.toLocaleDateString("id-ID") + 
    " pukul " + waktu.toLocaleTimeString("id-ID");

  // SIMPAN KE LOCAL STORAGE
  let data = JSON.parse(localStorage.getItem("laporan")) || [];
  data.push({ nama, judul, isi: isiLaporan, waktu: waktuKirim });
  localStorage.setItem("laporan", JSON.stringify(data));

  // ISI POP UP
  document.getElementById("pNama").textContent = nama;
  document.getElementById("pJudul").textContent = judul;
  document.getElementById("pIsi").textContent = isiLaporan;
  document.getElementById("pWaktu").textContent = waktuKirim;

  popup.style.display = "flex";
  form.reset();
  counter.textContent = "0 / 300";
});

function tutupPopup() {
  popup.style.display = "none";
}