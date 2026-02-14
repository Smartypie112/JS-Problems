for (let i = 1 , n = Number(prompt()); i < n; i++) {
  if (i%2 === 0 && Number.isInteger(Math.sqrt(i))) {
    console.log(i)
  }
}