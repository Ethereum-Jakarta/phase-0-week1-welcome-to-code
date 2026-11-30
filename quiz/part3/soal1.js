/*
# Belajar Looping | Part 3
## Soal 1

```js
// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax while. 
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan 
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
//tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua
```
*/

console.log("LOOPING PERTAMA");
let i = 1;
while( true) {
    if(i <= 10) {
        console.log(i);
        i++;
    } else {
        break;
    }
}
console.log("LOOPING KEDUA");
while( true) {
    if(i > 1) {
        i--;
        console.log(i);
    } else {
        break;
    }
}
