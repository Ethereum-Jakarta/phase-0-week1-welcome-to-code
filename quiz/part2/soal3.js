// Problem
// Mirip seperti soal nomor 2, namun kali ini gunakan substring untuk mengambil potongan dari tiap kata!

let word3 = 'wow JavaScript is so cool';
let exampleFirstWord3 = word3.substring(0, 3);

console.log('First Word: ' + exampleFirstWord3);

// ini kayak indeks awalnya masuk akhirnya -1 atau tidak masuk
// kalau gitu kita bisa pakai ujung awal soal 2, dan ujung akhir soal 2 + 1

// Definisikan Kata Kedua (huruf ke 4 sampai ke 13)
let secondword = word3.substring(4, 14)
console.log('Second Word: ' + secondword)

// Definisikan Kata Ketiga (huruf ke 15 sampai ke 17)
let a = word3.substring(15, 17)
console.log('Third Word: ' + a)

// Definisikan Kata Keempat (huruf ke 18 sampai ke 20)
let bd = word3.substring(18, 20)
console.log('four Word: ' + bd)

// Definisikan Kata Kelima (huruf ke 21 sampai ke 25)
let yanginic = word3.substring(21, 25)
console.log('Second Word: ' + yanginic)
