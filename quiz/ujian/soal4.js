
/*
## Soal 4
```js
//   Problem
//   Diberikan sebuah function xo(str) yang menerima satu parameter berupa string. 
//   Function akan me-return true jika jumlah karakter x sama dengan jumlah karakter o, dan false jika tidak.

function xo(str) {
    // you can only write your code here!
}
  
// TEST CASES
console.log(xo('xoxoxo')); // true
console.log(xo('oxooxo')); // false
console.log(xo('oxo')); // false
console.log(xo('xxxooo')); // true
console.log(xo('xoxooxxo')); // true
```
*/

/*
DECOMPOSTION
1. Cek apakah value yang di terima paramter itu string atau bukan (jika bukan return "input yang anda masukan harus berupa string")
2. Buat 2 paramter kosong bernama x dan o untuk menyimpan jumlah karakter "x" dan "o" yang ada didalam paramter
3. buat sebauh loop yang berlangsung sebanyak jumlah digit paramter string
4. buat pengkondisian yang mengcek apakah karakter setiap digit string itu merupakan sebuah "x" atau "o" jika salah satunya maka tambahkan 1 kedalam setiap variabelnya
5. return dan bandingkan hasilnya

*/

function xo(str) {
    if(typeof(str) !== "string" ) return false;
    let x = 0;
    let o = 0;

    for(let i = 0; i < str.length; i++) {
        if(str[i] === 'x') x += 1;
        else o += 1;
    }

    return o === x;
}

console.log(xo('xoxoxo'), true); // true
console.log(xo('oxooxo'), false); // false
console.log(xo('oxo'), false); // false
console.log(xo('xxxooo'), true); // true
console.log(xo('xoxooxxo'), true); // true