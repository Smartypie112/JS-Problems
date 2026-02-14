console.time()
for (let i = 1, n = Number(prompt("Enter your number")); i <= n; i++) {
  if (i % 2 == 0 ) {
  console.log(i);
}
}
console.timeEnd()