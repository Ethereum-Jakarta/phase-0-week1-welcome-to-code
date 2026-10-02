// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax for.
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
//tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua
let angkaMaximal = 10;
let start = 1;
let value = start;
console.log('LOOPING PERTAMA');

for(;value<=angkaMaximal;value++){
    console.log(`Nilai sekarang dari loop: ${value}`);
}

console.log('LOOPING KEDUA');

for (value--; value >= start; value--) {
    console.log(`Nilai sekarang dari loop: ${value}`);
}