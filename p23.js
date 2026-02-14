function MakePyramid(row){
 let space = " ";
 let block = "*";
 let spaceNo = 1;
 let blockNo = row;
 let str = "" ;
 for (let i = 1; i <= row; i++) {
  let spaces = "";
  let blocks = "";
   for (let j = blockNo*2 - 1; j >= 1 ; j--) {
    blocks += block;
   }
  blockNo = blockNo -1 ;
  for (let k = spaceNo; k >= 1 ; k--) {
     spaces += space;
   }
  spaceNo = spaceNo + 1 ;
  str = spaces + blocks;
  console.log(str)
 }
}
MakePyramid(8);