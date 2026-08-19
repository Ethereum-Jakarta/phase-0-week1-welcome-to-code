// notes:
// Problem buatlah bintang seperti berikut
//hasilnya
//*
//**
//***
//****
//*****

// code here
let stars = "";
for (let i = 1; i <= 5; i++) {
  stars = ""
  for (let j = 1; j <= i; j++) {
    stars += "*"
  }
  console.log(stars);
}
