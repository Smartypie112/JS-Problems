function MakeTriangle(row){
 let str = "*";
 for (let i = 1; i <= row; i++) {
  str = str + "*";
 }
 str = str.slice(0,-1);
 for (let j = 0; j < row; j++) {
  console.log(str)
  str = str.slice(0,-1)
}
}
MakeTriangle(4);