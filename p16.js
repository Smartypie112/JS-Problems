function CheckVowelOrConsonant( letter = ''){
  if (typeof(letter) !== String) return "Enter a string"
  if ('aeiou'.includes(letter.toLowerCase()) && letter !== ""  ) return "Vowel";
  else if (/[a-z]/.test(letter.toLowerCase())) return "Consonant";
  return "Invalid input"
}
console.log(CheckVowelOrConsonant(1))