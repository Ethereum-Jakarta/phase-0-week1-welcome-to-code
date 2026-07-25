// Soal 1
// Kamu diminta untuk memprogram suatu game sederhana, Proxytia namanya. 
// Untuk memulai game itu diperlukan 2 variabel (untuk sekarang), 
// yaitu nama dan peran. Variabel peran harus memiliki isi data, 
// bila nama kosong, pemain akan diberikan peringatan berupa "nama wajib diisi"
// bila kosong pemain akan diberikan peringatan berupa "Pilih Peranmu untuk memulai game". 
// Terdapat 3 peran berbeda yaitu Ksatria, Tabib, dan Penyihir. 
// Tugas Anda adalah untuk membuat program yang mengecek isi variabel 
// peran serta mengeluarkan respon sesuai isi variabel tersebut.
// ada 4 jenis respons sesuai dengan 3 jenis peran yaitu
// halo Ksatria ${nama} , kamu dapat menyerang dengan senjatamu!
// halo Tabib ${nama} , kamu akan membantu temanmu yang terluka
// halo Penyihir ${nama} , ciptakan keajaiban yang membantu kemenanganmu!
// tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada
// tips belajar penggunaan `` (backtick) pada javascript agar
// mudah dalam memasukan variabel ke dalam string
// tapi tanpa backtick juga ga masalah sih yg penting output sesuai

// algoritma


// isi algoritma mu disini (AWAS KALO GA DI ISI!!!!)
/*Algoritmanya: 
1. Pertama-tama deklarasikan nama dan peran, maka kita buat var nama dan peran.
2. Soal bilang nama kosong akan mengeluarkan "nama wajib diisi" kita buat ini jika nama kosong, saya melakukan check dengan fungsi length()
3. Kalau peran yang kosong keluarkan "Pilih peranmu..." kita pake aja else if kondisi kedua, disini saya pakai nested if 
4. Kondisi selanjutnya mengharuskan kita jika harus memiliki nama, maka kita buat dibawah kondisi bernilai true yaitu nested if sebelumnya
5. Untuk peran disini mempengaruhi respon jadi kita buat decision lagi tapi dengan kondisi peran yang berbeda beda, kira kira seperti itu

*/

//code disini gunakan console.log untuk outputnya
let nama = "Udin"
let peran = "ayam"
if ( nama.length < 1) {
    console.log("nama wajib diisi")
} else if(nama.length >= 1){
    if (peran.length < 1) {
        console.log("Pilih Peranmu untuk memulai game")
    } else if (peran == 'Ksatria') {
        console.log("halo Ksatria", nama, "kamu dapat menyerang dengan senjatamu!")
    } else if (peran == 'Tabib') {
        console.log("halo Tabib", nama, "kamu akan membantu temanmu yang terluka")
    } else if (peran == 'Penyihir') {
        console.log("halo Penyihir", nama, "ciptakan keajaiban yang membantu kemenanganmu!")
    } else {
        console.log("tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada")
}
}