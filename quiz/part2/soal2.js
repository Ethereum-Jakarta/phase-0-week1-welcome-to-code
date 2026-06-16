// Problem
// Pada tugas ini kamu diminta untuk "memecah" sebuah kalimat dan menampilkan setiap kata didalamnya.
//  Untuk soal nomor ini, gunakan akses satu per satu karakter dari string untuk mengambil setiap huruf dalam kata.
//   Terasa manual? Tidak apa-apa, kita coba ini dulu untuk saat ini.

// Hints
// Saat kamu mendapatkan tiap huruf, untuk membentuk setiap kata kamu tinggal menggunakan simbol + untuk membentuk kata
//  tersebut!

let word = "wow JavaScript is so cool";
let exampleFirstWord = word[0] + word[1] + word[2];

console.log("First Word: " + exampleFirstWord);
console.log("Second Word: " + word.slice(4, 14));
console.log("Third Word: " + word.slice(15, 17));
console.log("Fourth Word: " + word.slice(18, 20));
console.log("Fifth Word: " + word.slice(21, 25));
