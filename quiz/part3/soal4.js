// Buatlah 3 perulangan baru dari 1 - 100, dengan pertambahan counter sebesar 2, 5, dan 9.
// Pada 3 perulangan baru ini periksa setiap angka counter:

// Apabila bukan kelipatan yang ditentukan tidak perlu menuliskan apa-apa
// Apabila angka counter adalah kelipatan 3 dengan pertambahan 2, kelipatan 6 dengan pertambahan 5, dan kelipatan 10 dengan pertambahan 9, tuliskan:
// "3 kelipatan 3"dan seterusnya.

// ==== JAWABAN =====

// Perulangan Pertama
console.log("PERULANGAN +2")
for (i = 0; i < 100;){
    i += 2
    if (i % 3 == 0){
        console.log(i, "Kelipatan 3")
    }
}

// Perulangan Kedua
console.log("PERULANGAN +5")
for (i = 0; i < 100;){
    i += 5
    if (i % 3 == 0){
        console.log(i, "Kelipatan 3")
    }
}

// Perulangan Ketiga
console.log("PERULANGAN +9")
for (i = 0; i < 100;){
    i += 9
    if (i % 3 == 0){
        console.log(i, "Kelipatan 3")
    }
}

