// Problem
// Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax for. 
// Untuk membuat tantangan ini lebih menarik, kamu juga diminta untuk membuat suatu looping yang menghitung maju dan 
// menghitung mundur. Jangan lupa tampilkan di console juga judul 'LOOPING PERTAMA' dan 'LOOPING KEDUA'.
//tampilkan output yang menunjukan kalau looping itu maju pada looping pertama dan mundur pada looping kedua

/*
The for statement creates a loop with 3 optional expressions:

for (exp 1; exp 2; exp 3) {
  // code block to be executed
}
exp 1 is executed (one time) before the execution of the code block.

exp 2 defines the condition for executing the code block.

exp 3 is executed (every time) after the code block has been executed.
*/

console.log('LOOPING PERTAMA');
for (let i = 1; i <= 20; i++) {
    console.log(i);
}
console.log('LOOPING KEDUA');
for (let i = 20; i >= 1; i--) {
    console.log(i);
}