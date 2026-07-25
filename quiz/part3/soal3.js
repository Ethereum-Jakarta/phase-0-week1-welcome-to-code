// Hint: kamu akan menggunakan kondisional juga di kasus ini.

// Problem
// Buatlah sebuah perulangan 1 - 100 dengan pertambahan counter sebanyak 1
// Di dalam perulangan, periksa setiap angka counter:

// Apabila angka counter adalah angka genap, tuliskan GENAP
// Apabila angka counter adalah angka ganjil, tuliskan GANJIL


// ========== JAWABAN =============
// Cara Cek Ganjil Atau Genap Kita bisa melihat sisa bagi 2
// Jika Habis Maka Genap Jika sisa 1 Maka Ganjil
// Kita andaikan perulangannya objeknya apel

apel = 0
while (apel < 100) {
    apel += 1
    if (apel % 2 == 0) {
        ket_apel = "GENAP"
    } else {
        ket_apel = "GANJIL"
    }
    console.log("Jumlah Apel Sekarang: ", apel, ket_apel)
}