// Problem
// Pada tugas ini kamu diminta untuk "memecah" sebuah kalimat dan menampilkan setiap kata didalamnya.
// Untuk soal nomor ini, gunakan akses satu peruf dalam kata.r satu karakter dari string untuk mengambil setiap hu
// Terasa manual? Tidak apa-apa, kita coba ini dulu untuk saat ini.

// Hints
// Saat kamu mendapatkan tiap huruf, untuk membentuk setiap kata kamu tinggal menggunakan simbol + untuk membentuk kata
//  tersebut!

let word = 'wow JavaScript is so cool';
let exampleFirstWord = word[0] + word[1] + word[2];

console.log('First Word: ' + exampleFirstWord);
//lanjutkan dengan struktur log diatas

// Ada 5 Kata yang dipisah spasi

// Definisikan Kata Kedua (huruf ke 4 sampai ke 13)
let secondword = word[4] + word[5] + word[6] + word[7] + word[8] + word[9] + word[10] + word[11] + word[12] + word[13];
console.log('Second Word: ' + secondword);

// Definisikan Kata Ketiga (huruf ke 15 - 16)
let third = word[15] + word[16] 
console.log('third Word: ' + third);

// Definisikan Kata Keempat (huruf 18 - 19)
let keempat= word[18] + word[19]
console.log('four Word: ' + keempat)

// Definisikan Kata Kelima (huruf 21 - 24)
let kelima = word[21] + word[22] + word[23] + word[24]
console.log('five Word: ' + kelima);