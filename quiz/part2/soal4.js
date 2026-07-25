// Problem
// Mirip seperti soal nomor 3, tapi tampilkan juga panjang kata masing-masingnya!


let word4 = 'wow JavaScript is so cool';
let exampleFirstWord4 = word4.substring(0, 3);

let firstWordLength = exampleFirstWord4.length;

console.log('First Word: ' + exampleFirstWord4 + ', with length: ' + firstWordLength);

// Definisikan Sumber 
let exampleFirstWord5 = word4.substring(4, 14);
let exampleFirstWord6 = word4.substring(15, 17);
let exampleFirstWord7 = word4.substring(18, 20);
let exampleFirstWord8 = word4.substring(21, 25);

// Definisikan Var Panjangnya + Perbaiki Sumbernya
let secondWordLength = exampleFirstWord5.length;
let thirdWordLength = exampleFirstWord6.length;
let fourWordLength = exampleFirstWord7.length;
let fivetWordLength = exampleFirstWord8.length;

// Syntax Output
console.log('First Word: ' + exampleFirstWord5 + ', with length: ' + secondWordLength);
console.log('First Word: ' + exampleFirstWord6 + ', with length: ' + thirdWordLength);
console.log('First Word: ' + exampleFirstWord7 + ', with length: ' + fourWordLength);
console.log('First Word: ' + exampleFirstWord8 + ', with length: ' + fivetWordLength);