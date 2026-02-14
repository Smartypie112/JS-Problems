function MakePyramid(row){
 let space = " ";
 let block = "*";
 let spaceNo = row - 1 ;//3
 let blockNo = 1 ;
 let str = "" ;
 for (let i = 1; i <= row; i++) {
  let spaces = "";
  let blocks = "";
  // make side spaces of left
   for (let j = spaceNo; j >= 1 ; j--) {
     spaces += space;
   }
  spaceNo = spaceNo - 1 ;
 // make layers
  for (let k = blockNo; k >= 1 ; k--) {
  if (k == 1 || blockNo == k || i == 1 || row == i)   blocks += block;
// make inside spaces
 else blocks += space;
 }
  str = spaces + blocks;
  blockNo = blockNo + 2 ;
  console.log(str)
}
 }

MakePyramid(9);