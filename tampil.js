import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

async function loadData() {
  const tbody = document.querySelector("#tabelNilai tbody");
  tbody.innerHTML = "<tr><td colspan='5'>Loading...</td></tr>";

  try {
    const querySnapshot = await getDocs(collection(db, "mahasiswa"));
    tbody.innerHTML = "";

    if (querySnapshot.empty) {
      tbody.innerHTML = "<tr><td colspan='5'>Belum ada data</td></tr>";
      return;
    }

    querySnapshot.forEach((docItem) => {
      const data = docItem.data();
      const id = docItem.id;

      const row = `
        <tr>
          <td>${data.nama}</td>
          <td>${data.nim}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
          <td><button class="btn btn-danger btn-sm" onclick="hapusData('${id}')">🗑️ Hapus</button></td>
        </tr>`;
      tbody.innerHTML += row;
    });
  } catch (error) {
    console.error("Gagal mengambil data:", error);
    tbody.innerHTML = "<tr><td colspan='5'>Gagal memuat data</td></tr>";
  }
}

window.hapusData = async function (id) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;
  try {
    await deleteDoc(doc(db, "mahasiswa", id));
    alert("Data berhasil dihapus!");
    loadData();
  } catch (error) {
    console.error("Gagal menghapus data:", error);
  }
};

window.addEventListener("load", loadData);
