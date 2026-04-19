function konversiMenit(menit) {
    let menitDepan = 0;
    let detik = 0;

    menitDepan = Math.round(menit / 60);
    detik = menit % 60;
    // you can only write your code here!
    if (menitDepan < 10 && detik < 10) {
        return String("0" + menitDepan + ":" + "0" + detik);
    } else if (menitDepan < 10) {
        return String("0" + menitDepan + ":" + detik);
    } else if (detik < 10) {
        return String(menitDepan + ":" + "0" + detik);
    } else {
        return String(menitDepan + ":" + detik);
    }
}

console.log(konversiMenit(63)); // 1:03
console.log(konversiMenit(124)); // 2:04
console.log(konversiMenit(53)); // 0:53
console.log(konversiMenit(88)); // 1:28
console.log(konversiMenit(120)); // 2:00
