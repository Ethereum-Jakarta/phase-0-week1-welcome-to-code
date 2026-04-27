// ## Soal 4
//   Problem
//   Diberikan sebuah function xo(str) yang menerima satu parameter berupa string. 
//   Function akan me-return true jika jumlah karakter x sama dengan jumlah karakter o, dan false jika tidak.

function xo(str) {
    // you can only write your code here!
    let strLength = str.length
    let xAm = 0
    let oAm = 0
    for(let i = 0; i <= strLength - 1; i++) {
        if (str[i] == `x`) {
            xAm += 1
        }
        else if (str[i] == `o`) {
            oAm += 1
        }
    }

    return xAm == oAm
}
  
// TEST CASES
console.log(xo('xoxoxo')); // true
console.log(xo('oxooxo')); // false
console.log(xo('oxo')); // false
console.log(xo('xxxooo')); // true
console.log(xo('xoxooxxo')); // true