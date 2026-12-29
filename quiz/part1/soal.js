/*
# Conditional Statement | Part 1

oke kawan-kawan, disini kalian akan belajar yang namanya Conditional Statement, Logical Operator, dan Comparisons Operator.

singkatnya sih disini belajar if else, namun nanti ada soal yang dimana kamu harus belajar cara membaca dokumentasi dan cara belajar mandiri, yaitu soal bertema Switch hehe.

yak Buka aja W3school dan kerjakan soal soal berikut

## Soal 1:
```js
// Kamu diminta untuk memprogram suatu game sederhana, Proxytia namanya. 
// Untuk memulai game itu diperlukan 2 variabel (untuk sekarang), 
// yaitu nama dan peran. Variabel peran harus memiliki isi data, 
// bila nama kosong, pemain akan diberikan peringatan berupa "nama wajib diisi"
// bila kosong pemain akan diberikan peringatan berupa "Pilih Peranmu untuk memulai game". 
// Terdapat 3 peran berbeda yaitu Ksatria, Tabib, dan Penyihir. 
// Tugas Anda adalah untuk membuat program yang mengecek isi variabel 
// peran serta mengeluarkan respon sesuai isi variabel tersebut.
//ada 4 jenis respons sesuai dengan 3 jenis peran yaitu
//halo Ksatria ${nama} , kamu dapat menyerang dengan senjatamu!
//halo Tabib ${nama} , kamu akan membantu temanmu yang terluka
//halo Penyihir ${nama} , ciptakan keajaiban yang membantu kemenanganmu!
//tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada
//tips belajar penggunaan `` (backtick) pada javascript agar
//mudah dalam memasukan variabel ke dalam string
//tapi tanpa backtick juga ga masalah sih yg penting output sesuai

// algoritma
//isi algoritma mu disini (AWAS KALO GA DI ISI!!!!)

===ALGORITMA===
1. Buat sebauh function bernama Proxytia yang menerima 2 paramter berupa "nama" dan "peran"
2.Buat pengkondisian jika peran yang di pilih user itu ada maka kembalikan pesan khusus sesua dengan peran yang dipilih user dan kembalikan pesan yang berbeda sendiri jika user memasukan peran yang tidak ada.


let nama = "", peran = "";

//code disini gunakan console.log untuk outputnya

```
*/


function proxytia(nama, peran) {
    if(nama.length === 0) return 'nama wajib diisi';
    if(peran.length === 0) return `Pilih Peranmu untuk memulai game`;


    if(peran === `Ksatria`) return `halo Ksatria ${nama} , kamu dapat menyerang dengan senjatamu!`;
    else if(peran === 'Tabib') return `halo Tabib ${nama} , kamu akan membantu temanmu yang terluka`;
    else if(peran === `Penyihir`) return `halo Penyihir ${nama} , ciptakan keajaiban yang membantu kemenanganmu!`;
    else {return `tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada`;}
}

console.log(proxytia(`udin`, ``));
console.log(proxytia(``, `Ksatria`));
console.log(proxytia(`udin`, `Ksatria`));
console.log(proxytia(`udin`, `Tabib`));
console.log(proxytia(`udin`, `Penyihir`));


