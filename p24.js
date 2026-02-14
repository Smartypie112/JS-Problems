function MakeSquare(row){
 let str = "";
 for (let i = 1; i <= row; i++) {
for (let j = 1; j <= row; j++) {
 if (j == 1 || row == j || i == 1 || row == i)   str += "*";
 else str += " ";
 }
  console.log(str);
  str = "";
 }
}

MakeSquare(10);