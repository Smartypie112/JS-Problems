function maxOfThree(a,b,c){
if (a >= b && b >= c) {
  console.log(`${a} is the greatest`)
}else if (b >= c) {
  console.log(`${b} is the greatest`)
}else{
console.log(`${c} is the greatest`)
}
}

maxOfThree(87,29,287)