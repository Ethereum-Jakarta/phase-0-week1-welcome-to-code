//   Problem
//   Diberikan sebuah function xo(str) yang menerima satu parameter berupa string. 
//   Function akan me-return true jika jumlah karakter x sama dengan jumlah karakter o, dan false jika tidak.

// Code here
function xo(str) {
    let jumlahX = 0
    let jumlahO = 0
 
    for(let i = 0; i < str.length; i++) {
        if(str[i] === "x"){
            jumlahX++
        }
        if(str[i] === "o"){
            jumlahO++
        }
    }

    console.log("Jumlah X: ", jumlahX)
    console.log("Jumlah O: ",jumlahO)

    if(jumlahX === jumlahO){
        return true
    } 
    return false

}

// TEST CASES
console.log(xo('xoxoxo')); // true
console.log(xo('oxooxo')); // false
console.log(xo('oxo')); // false
console.log(xo('xxxooo')); // true
console.log(xo('xoxooxxo')); // true