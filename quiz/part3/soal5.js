// Problem buatlah bintang seperti berikut
let input = 5;
//hasilnya
//*
//**
//***
//****
//*****
let bintang = "";
for (i = 1; i <= input; i++) {
  for (j = 1; j <= i; j++) {
    bintang = bintang + "*";
  }
  console.log(bintang);
  bintang = "";
}
