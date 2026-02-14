let add = 0;
for (let i = 0 , n = Number(prompt("Enter")); i < n; i++) {
  if (i%2 !== 0) {
    add += i ;
  }
}
console.log(add)