function MakePyramid(row){
 let space = " ";
 let block = "*";
 let spaceNo = row - 1 ;//3
 let blockNo = 1 ;
 let str = "" ;
 for (let i = 1; i <= row; i++) {
  let spaces = "";
  let blocks = "";
   for (let j = spaceNo; j >= 1 ; j--) {
     spaces += space;
   }
  spaceNo = spaceNo - 1 ;
  for (let k = blockNo; k >= 1 ; k--) {
     blocks += block;
   }
  str = spaces + blocks;
  blockNo = blockNo + 2 ;
  console.log(str)
 }
}
MakePyramid(8);