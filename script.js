const SUPABASE_URL = "https://rrenvqhnrqmumwfoufay.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_WGx8DR8Iy4gQw2Njbr5H4g_640v26St";

const form = document.getElementById("formSiswa");
const statusDiv = document.getElementById("status");
const tabelSiswa = document.getElementById("tabelSiswa");

// Fungsi ambil data dari Supabase
async function loadData() {
  tabelSiswa.innerHTML = "";

  const response = await fetch(`${SUPABASE_URL}/rest/v1/Siswa?select=*`, {
    method: "GET",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json"
    }
  });

  const data = await response.json();

  data.forEach((siswa) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${siswa.NIS}</td>
      <td>${siswa.Nama}</td>
      <td>${siswa.Tempat_Lahir}</td>
      <td>${siswa.Tanggal_Lahir}</td>
      <td>${siswa.Jenis_Kelamin}</td>
      <td>${siswa.Alamat}</td>
      <td>${siswa.No_Handphone}</td>
    `;
    tabelSiswa.appendChild(row);
  });
}

// Fungsi simpan data ke Supabase
form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const siswaBaru = {
    NIS: document.getElementById("nis").value,
    Nama: document.getElementById("nama").value,
    Tempat_Lahir: document.getElementById("tempat_lahir").value,
    Tanggal_Lahir: document.getElementById("tanggal_lahir").value,
    Jenis_Kelamin: document.getElementById("jenis_kelamin").value,
    Alamat: document.getElementById("alamat").value,
    No_Handphone: document.getElementById("no_handphone").value
  };

  const response = await fetch(`${SUPABASE_URL}/rest/v1/Siswa`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    },
    body: JSON.stringify(siswaBaru)
  });

  if (response.ok) {
    statusDiv.style.color = "green";
    statusDiv.innerHTML = "✅ Data siswa berhasil disimpan!";
    form.reset();
    loadData();
  } else {
    const err = await response.json();
    statusDiv.style.color = "red";
    statusDiv.innerHTML = "❌ Gagal menyimpan data: " + JSON.stringify(err);
  }
});

// pertama kali load
loadData();
