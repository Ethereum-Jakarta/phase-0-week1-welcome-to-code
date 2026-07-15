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
// pertama masukan nama dan peran 
// jika nama kosong akan di beri peringatan "nama wajib diisi"
// jika peran kosong akan diberi peringatan "pilih peranmu untuk memulai game"
//
// kedua, setelah selesai memasukan nama dan peran
// jika pemain memilih role ksatria maka outputnya berupa "halo kesatria (nama), kamu dapat menyerang dengan senjatamu!"
// jika pemain memilih role Tabib maka outputnya berupa "halo Tabib (nama), kamu akan membantu temanmu yang terluka"
// jika pemain memilih role Penyihir maka outputnya berupa "halo Penyihir (nama), ciptakan keajaiban yang membantu kemenanganmu!"
// 
// ketiga, setelah pemain memasukan nama namun role yang dipilih tidak ada atau typo
// jika pemain memilih role yang tidak ada ataupun typo dalam mengisi maka outputnya berupa "tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada"



let nama = "Mambo", peran = "Penyihir";

//code disini gunakan console.log untuk outputnya

if (nama === `` ) {
    console.log (`nama wajib diisi`);
} else if (peran === ``) {
    console.log (`pilih peranmu untuk memulai game`);
} else if (peran === `Ksatria`) {
    console.log (`halo Ksatria ${nama} , kamu dapat menyerang dengan senjatamu!`);
} else if (peran === `Tabib`) {
    console.log (`halo Tabib ${nama} , kamu akan membantu temanmu yang terluka`);
} else if (peran === `Penyihir`) {
    console.log (`halo Penyihir ${nama} , ciptakan keajaiban yang membantu kemenanganmu!`);
} else {
    console.log (`tapi kayaknya kamu jadi bot aja ya, peran yang kamu pilih ga ada`);
}

// Clear