// ============================================
// SOAL 3
// ============================================

// Buatlah sebuah fungsi bernama processSentence(), yang akan memproses seluruh parameter yang diinput menjadi 
// satu kalimat berikut: 
// "Nama saya [Name], umur saya [Age] tahun, alamat saya di [Address], dan saya punya hobby yaitu [hobby]!"

// Code here
let name = "Agus";
let age = 30;
let address = "Jln. Malioboro, Yogjakarta";
let hobby = "gaming";

function processSentence(name, age, address, hobby) {
    return `Nama saya ${name}, Umur saya ${age} tahun.\nAlamat saya di ${address}, dan saya punya hobby yaitu ${hobby}!`

}

let fullSentence = processSentence(name, age, address, hobby)

console.log(fullSentence) // Menampilkan "Nama saya Agus, umur saya 30 tahun, alamat saya di Jln. Malioboro, Yogjakarta, dan saya punya hobby yaitu gaming!"