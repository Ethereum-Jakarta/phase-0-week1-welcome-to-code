//   Problem
//   Diberikan sebuah function xo(str) yang menerima satu parameter berupa string. 
//   Function akan me-return true jika jumlah karakter x sama dengan jumlah karakter o, dan false jika tidak.

function xo(str) {
    // you can only write your code here!
    let jumlah_x = str.split("x").length - 1
    let jumlah_o = str.split("o").length - 1
    if (jumlah_x == jumlah_o){
        return true
    } else if (jumlah_x > jumlah_o || jumlah_x < jumlah_o) {
        return false
    }
}
  
// TEST CASES
console.log(xo('xoxoxo')); // true
console.log(xo('oxooxo')); // false
console.log(xo('oxo')); // false
console.log(xo('xxxooo')); // true
console.log(xo('xoxooxxo')); // true