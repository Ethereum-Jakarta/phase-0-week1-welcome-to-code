// Problem
// Diberikan sebuah function konversiMenit(menit) yang menerima satu parameter berupa angka yang merupakan ukuran waktu 
// dalam menit. Function akan me-return string waktu dalam format jam:menit berdasarkan menit tersebut. 
// Contoh, jika menit adalah 63, maka function akan me-return "1:03".


function konversiMenit(menit) {
    // you can only write your code here!
    let menit_out = 0
    let menitBaru = 0
    if (menit < 60) {
        menit_out = 0
        menitBaru = menit
        return `${menit_out}:${menitBaru}`
    }
    while (menit >= 60){
        menitBaru = menit - 60
        menit = menitBaru
        menit_out += 1
        }
    menitBaru = String(menitBaru).padStart(2, "0")
    return `${menit_out}:${menitBaru}`
}

  
// TEST CASES
console.log(konversiMenit(63)); // 1:03
console.log(konversiMenit(124)); // 2:04
console.log(konversiMenit(53)); // 0:53
console.log(konversiMenit(88)); // 1:28
console.log(konversiMenit(120)); // 2:00