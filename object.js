// Contoh Object 
let siswa = {
  nama: "Galang Agung Munggaran",
  umur: 16,
  jurusan: "RPL (Rekayasa Perangkat Lunak)",
  kelas: "XI RPL",
  hobi: ["Ngoding", "Gaming", "Membaca"],
  aktif: true,

  // Method untuk perkenalan
  perkenalan: function () {
    return `Halo, nama saya ${this.nama}, saya dari jurusan ${this.jurusan} kelas ${this.kelas}.`;
  },

  // Method untuk menampilkan hobi
  tampilkanHobi: function () {
    return `Hobi saya adalah: ${this.hobi.join(", ")}.`;
  },
};

// Menampilkan properti
console.log(siswa.nama);
console.log(siswa.umur);
console.log(siswa.jurusan);

// Memanggil method
console.log(siswa.perkenalan());
console.log(siswa.tampilkanHobi());
