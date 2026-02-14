function CheckLeapYear(year){
// Check its a year or not.
 const NumYear = Number(year);
 if (String(NumYear).length != 4) {
   return "Not a year"
 }
// Check its a leap year or not.
 if (year % 4 == 0 && !(year.toString().includes("00"))) {
  return "Leap Year" ;
}
else if (year.toString().includes("00") && year % 400 == 0) {
  return "Leap Year" ;
}
  return "Not Leap Year"
}
console.log(CheckLeapYear(1600));