let str1 = "Wisu";
let str2 = "Developer";
let m = str1.length;
let n = str2.length;
let joinedStr = "";

let i = 0;

while (i < m || i < n) {
  joinedStr += str1[i] || "";
  joinedStr += str2[i] || "";
  i++;
}

console.log(joinedStr)