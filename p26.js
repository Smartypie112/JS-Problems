function MakeBinaryTriangle(row){
let BlockNo = 1 ;
let Block = 0 ;
let Layer = "";
for (let i = 1; i <= Number(row); i++) {
  for (let j = 1; j <= BlockNo; j++) {
    Layer += Block;
    Block = Number(!Block) ;
  }
  console.log(Layer)
 BlockNo = BlockNo + 1 ;
 Layer = ""
}
}
MakeBinaryTriangle(10)