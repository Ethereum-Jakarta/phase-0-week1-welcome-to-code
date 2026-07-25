// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax while. 
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan 
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
// tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua

let apel = 1
console.log("Jumlah Apel Sekarang: ", apel)
while (apel < 2){
    console.log("LOOPING PERTAMA")
    apel += 1
    console.log("Jumlah Apel Bertambah 1: ", apel)
    if (apel == 2){
        console.log("LOOPING KEDUA")
        apel -= 1
        console.log("Jumlah Apel Berkurang 1: ", apel)
        break
    }
}
