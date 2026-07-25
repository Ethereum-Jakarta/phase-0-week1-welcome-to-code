// Soal 2
// Kamu akan diberikan sebuah tanggal dalam tiga variabel, yaitu hari, bulan, dan tahun. 
// Disini kamu diminta untuk membuat format tanggal. Misal tanggal yang diberikan adalah hari 1, bulan 5, dan tahun 1945. Maka, output yang harus kamu proses adalah menjadi 1 Mei 1945.

// Gunakan switch case untuk kasus ini!

// Contoh:
// let hari = 21; let bulan = 1; let tahun = 1945;
// Maka hasil yang akan tampil di console adalah: '21 Januari 1945';
//tips gunakan keyword ini di google "conditional switch case javascript"
//dan mulailah membaca dan mencontek di stackoverflow xixixi

let tanggal = 17; // assign nilai variabel tanggal disini! (dengan angka antara 1 - 31)
let bulan = 9; // assign nilai variabel bulan disini! (dengan angka antara 1 - 12)
let tahun = 2007; // assign nilai variabel tahun disini! (dengan angka antara 1900 - 2200)

//code switch case kamu disini
switch (bulan) {
    case 0:
        bulan = "Januari";
        console.log(tanggal, bulan, tahun)
        break
    case 1:
        day = "Februari";
        console.log(tanggal, bulan, tahun)
        break
    case 2:
        day = "Maret";
        console.log(tanggal, bulan, tahun)
        break
    case 3:
        bulan = "April";
        console.log(tanggal, bulan, tahun)
        break
    case 4:
        bulan = "Mei";
        console.log(tanggal, bulan, tahun)
        break
    case 5:
        bulan = "Juni";
        console.log(tanggal, bulan, tahun)
        break
    case 6:
        bulan = "July";
        console.log(tanggal, bulan, tahun)
        break
    case 7:
        bulan = "Agustus";
        console.log(tanggal, bulan, tahun)
        break
    case 8:
        bulan = "September";
        console.log(tanggal, bulan, tahun)
        break
    case 9:
        bulan = "Oktober";
        console.log(tanggal, bulan, tahun)
        break
    case 10:
        bulan = "November";
        console.log(tanggal, bulan, tahun)
        break
    case 11:
        bulan = "Desember";
        console.log(tanggal, bulan, tahun)
        break
}   