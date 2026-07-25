// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax for. 
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan 
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
// tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua

for (let i = 1; i < 2; i++) {
    console.log("Jumlah i awal definisi adalah ", i)
    console.log("LOOPING PERTAMA")
    i += 1
    console.log("Jumlah i Setelah Ditambah 1: ", i)
    if (i == 2) {
        console.log("LOOPING KEDUA")
        i -= 1
        console.log("Jumlah i Setelah dikurangi 1 Adalah ", i)
        break
    }
}