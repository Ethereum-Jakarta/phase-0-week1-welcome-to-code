/*
## Soal 1

```js
// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax while. 
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan 
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
//tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua
```
*/

// Looping pertama Maju 1-10

console.log(`LOOPING PERTAMA MAJU`)
let i = 1;
while(i <=  10) {
    console.log(`Looping Maju ke ${i}`);
    i++;
}

console.log();

console.log(`LOOPING KE DUA MUNDUR`);
i = 10;

while(i > 0) {
    console.log(`Looping Mundur ke ${i}`);
        i--;
}



