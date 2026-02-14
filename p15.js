function calculateBill(units){
  let charges;
   if (units <= 0) return "No Bill"
   else if (units <= 100) {
     total = 5 * units ;
   }else if (units <= 200) {
     total = (units - 100) * 7 + (100 * 5);
   }else if (units <= 300) {
     total = (units - 200 ) * 10 + (100 * 7) + (100 * 5);
   }else{
   total = ( units - 300 ) + ( 100 * 10 ) + (100 * 7) + (100 * 5);
}
return `$ ${total}` ;
}

console.log(calculateBill(250));