function MakePyramid(row){
 let space = " ";
 let block = "*";
 let spaceNo = 1;
 let blockNo = row*2 - 1;
 let Layer = "" ;
 for (let i = 1; i <= Number(row); i++) {
  // make left spaces
   for (let j = 1; j < spaceNo; j++) {
     Layer += space;
   }
  // Increases left spacee  to 1
  spaceNo = spaceNo + 1 ;
  // Make layers
  for (let k = 0; k < blockNo ; k++) {
  // add * to edges of triangle expext 1st and last
  if (i == 1 || i == Number(row) || k == 0 || k == (blockNo - 1)) {
    Layer += block;
  }// Add inside spaces
else if (k != (blockNo - 1)) {
    Layer += space
  }
  }
  // Decrease block used in every layer by 2
  blockNo = blockNo - 2;
  console.log(Layer)
  // Reset Layer
  Layer = ""
 }
}
MakePyramid(14);