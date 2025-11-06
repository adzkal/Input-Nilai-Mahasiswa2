import { db } from "./firebase-config.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

document.getElementById("nilaiForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!nama || !nim || !matkul || !nilai) {
    alert("⚠️ Semua field harus diisi!");
    return;
  }

  try {
    await addDoc(collection(db, "mahasiswa"), {
      nama,
      nim,
      matkul,
      nilai: Number(nilai),
      waktu: new Date().toISOString()
    });
    alert("✅ Data berhasil disimpan!");
    document.getElementById("nilaiForm").reset();
  } catch (error) {
    console.error(error);
    alert("❌ Gagal menyimpan data.");
  }
});
