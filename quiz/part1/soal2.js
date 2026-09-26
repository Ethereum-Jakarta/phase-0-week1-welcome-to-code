// Kamu akan diberikan sebuah tanggal dalam tiga variabel, yaitu hari, bulan, dan tahun. Disini kamu diminta untuk membuat format tanggal. Misal tanggal yang diberikan adalah hari 1, bulan 5, dan tahun 1945. Maka, output yang harus kamu proses adalah menjadi 1 Mei 1945.

// Gunakan switch case untuk kasus ini!

// Contoh:

// let hari = 21; let bulan = 1; let tahun = 1945;

// Maka hasil yang akan tampil di console adalah: '21 Januari 1945';

//tips gunakan keyword ini di google "conditional switch case javascript"
//dan mulailah membaca dan mencontek di stackoverflow xixixi

let tanggal = 12; // assign nilai variabel tanggal disini! (dengan angka antara 1 - 31)
let bulan = 14; // assign nilai variabel bulan disini! (dengan angka antara 1 - 12)
let tahun = 2001; // assign nilai variabel tahun disini! (dengan angka antara 1900 - 2200)
let bulanString;
let valid = 1;
//code switch case kamu disini

switch(bulan){
    case 1:
        bulanString = "Januari";
        break;
    case 2:
        bulanString = "Februari";
        break;
    case 3:
        bulanString = "Maret";
        break;
    case 4:
        bulanString = "April";
        break;
    case 5:
        bulanString = "Mei";
        break;
    case 6:
        bulanString = "Juni";
        break;
    case 7:
        bulanString = "Juli";
        break;
    case 8:
        bulanString = "Agustus";
        break;
    case 9:
        bulanString = "September";
        break;
    case 10:
        bulanString = "Oktober";
        break;
    case 11:
        bulanString = "November";
        break;
    case 12:
        bulanString = "Desember";
        break;
    default:
        valid = 0;
        console.log("Bulan tidak valid!")
        break;
}
if(valid){
    console.log(`${tanggal} ${bulanString} ${tahun}` )
}
