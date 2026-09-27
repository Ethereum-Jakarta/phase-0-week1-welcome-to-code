let genapCount = 0;
let ganjilCount = 0;
for(let i = 1; i<=100; i++){
    if(i%2==1){
        ganjilCount++;
        console.log(`Angka ${i} adalah ganjil, tambah ganjil 1`);
    }
    else{
        genapCount++;
        console.log(`Angka ${i} adalah genap, tambah genap 1`);
    }

    console.log(`Jumlah angka genap saat ini: ${genapCount}`);
    console.log(`Jumlah angka ganjil saat ini: ${ganjilCount}`);
}