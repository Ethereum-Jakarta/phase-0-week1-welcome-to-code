/*
## Soal 5. Bintang asteriks
```js
// Problem buatlah bintang seperti berikut
let input = 5
//hasilnya
//*
//**
//***
//****
//*****
```
*/
pattern = '';
for(let input = 5; input > 0; input--){
    for(let inner = 5; inner >= input; inner--){
        pattern += '*';
    }
    pattern += '\n';
}
console.log(pattern);
