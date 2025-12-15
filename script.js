// ====== ALERT UNTUK MENYAPA PENGGUNA ======
alert("Selamat datang di Matchaheya!");

// ====== CONSOLE.LOG UNTUK INFORMASI UMKM ======
const namaUMKM = "Matchaheya";
console.log("Nama UMKM:", namaUMKM);

// Jumlah produk awal (misal 5 produk)
let jumlahProduk = 5;
console.log("Jumlah produk awal:", jumlahProduk);

// Tambah produk baru
jumlahProduk += 2;
console.log("Jumlah produk setelah penambahan:", jumlahProduk);

// Jumlah produk berdasarkan kategori
let produkMinuman = 3;
let produkMakanan = 4;
console.log("Jumlah produk minuman:", produkMinuman);
console.log("Jumlah produk makanan:", produkMakanan);

// Total seluruh produk
let totalProduk = produkMinuman + produkMakanan;
console.log("Total produk yang tersedia:", totalProduk);

// Informasi tambahan
let promoAktif = true;
console.log("Apakah ada promo aktif?", promoAktif ? "Ya, ada promo spesial!" : "Belum ada promo saat ini.");