/*
## Soal 3
```js

// Problem
// Diberikan sebuah function konversiMenit(menit) yang menerima satu parameter berupa angka yang merupakan ukuran waktu 
// dalam menit. Function akan me-return string waktu dalam format jam:menit berdasarkan menit tersebut. 
// Contoh, jika menit adalah 63, maka function akan me-return "1:03".

function konversiMenit(menit) {
    // you can only write your code here!
}
  
// TEST CASES
console.log(konversiMenit(63)); // 1:03
console.log(konversiMenit(124)); // 2:04
console.log(konversiMenit(53)); // 0:53
console.log(konversiMenit(88)); // 1:28
console.log(konversiMenit(120)); // 2:00
```
*/

/*
Decomposition
1. dapatkan nilai jam 
2. dapatkan nilai menit
3. cek apakah sisa menit digitnya lebih dari 1 (jika ya skip, jika tidak tambahkan angka 0 di depan digitnya)
4. return hasilnya dalam format `${}`
*/

function konversiMenit(menit) {
    let jam = Math.floor(menit / 60);
    let totalMenit = menit % 60;

    let min = String(totalMenit).padStart(2, "0");


    return `${jam}:${min}` ; 
  
}

console.log(konversiMenit(63), '1:03'); // 1:03
console.log(konversiMenit(124), '2:04'); // 2:04
console.log(konversiMenit(53), '0:53'); // 0:53
console.log(konversiMenit(88), '1:28'); // 1:28
console.log(konversiMenit(120), '2:00'); // 2:00