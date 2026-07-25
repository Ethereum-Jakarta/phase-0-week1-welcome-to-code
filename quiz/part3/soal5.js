// Problem buatlah bintang seperti berikut
let input = 5
//hasilnya
//*
//**
//***
//****
//*****

// JAWABAN
let str = ""
console.log("hasilnya")
for (i=1; i <= input; i++){
    for (j=1; j <= i; j++){
        str += "*"
    }
    str += "\n"
}
console.log(str)