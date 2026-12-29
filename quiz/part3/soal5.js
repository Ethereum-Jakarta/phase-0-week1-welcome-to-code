/*
## Soal 5. Bintang asteriks
```js
// Problem buatlah bintang seperti berikut
let input = 5
//hasilnya
//*
//**
//***
//****
//*****
```

BAHAN-BAHAN
1. BUBLE SHORT
2. Function
3. 

*/

// buat sebau function
// inisialisasi sebauh vraibel bernama hasil untuk menyimpan bintang dan garis yang baru di buat
// buat sebuah for loop untuk membuat sebuah garis dari setiap bintang
// buat sebau inner loop untuk membuat sebuah bintang di setiap garis
// diluar inner loop masukan bintang dan buat baris baru jika baris saat ini lebih kecil dar jumlah bintang
// di luar kedua loop kembalikan variabel hasil


function star(str) {
    let result = "";

    for(let i = 1; i <= str; i++) {
        let baris = "";
        for(let y = 1; y <= i; y++) {
            baris += "*";
        }
        result += baris +  (i < str ? "\n": "");
    } 

    return result;
}


console.log(star(5));