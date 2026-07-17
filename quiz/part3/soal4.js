// Buatlah 3 perulangan baru dari 1 - 100, dengan pertambahan counter sebesar 2, 5, dan 9.
// Pada 3 perulangan baru ini periksa setiap angka counter:

// Apabila bukan kelipatan yang ditentukan tidak perlu menuliskan apa-apa
// Apabila angka counter adalah kelipatan 3 dengan pertambahan 2, kelipatan 6 dengan pertambahan 5, dan kelipatan 10 dengan pertambahan 9, tuliskan:
// "3 kelipatan 3"dan seterusnya.

let counter2 = 1;

while (counter2 <= 100) {
    if (counter2 % 3 === 0) {
        console.log(counter2 + " kelipatan 3");
    }
    counter2 += 2;
}


let counter5 = 1;

while (counter5 <= 100) {
    if (counter5 % 6 === 0) {
        console.log(counter5 + " kelipatan 6");
    } 
    counter5 += 5;
} 

let counter9 = 1;

while (counter9 <= 100) {
    if (counter9 % 10 === 0) {
        console.log(counter9 + " kelipatan 10");
    } 
    counter9 += 9;
} 