function MakeTriangle(row){
 let str = "";
 for (let i = 1; i <= row; i++) {
  str += "*";
  console.log(str);
 }
}
MakeTriangle(4);