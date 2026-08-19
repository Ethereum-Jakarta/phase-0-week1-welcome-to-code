// notes :
// 3 var [Day, Month, Year]

// code
let date = 21;
let month = "February";
let year = 2001;

switch (month) {
  case "January":
    month = "January";
    break;
  case "February":
    month = "February";
    break;
  case "March":
    month = "March";
    break;
  case "April":
    month = "April";
    break;
  case "May":
    month = "May";
    break;
  case "June":
    month = "June";
    break;
  case "July":
    month = "July";
    break;
  case "August":
    month = "August";
    break;
  case "September":
    month = "September";
    break;
  case "Oktober":
    month = "Oktober";
    break;
  case "November":
    month = "November";
    break;
  case "Desember":
    month = "Desember";
    break;
  default:
    console.log("Bulan yang kamu pilih tidak ada");
    month = null;
}
if (month !== null) {
  console.log(`${date} ${month} ${year}`);
}

// example  [ '21 Januari 1945' ]
