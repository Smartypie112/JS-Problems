function CheckChar(char){
  let StringChar = String(char);
  let charCode = StringChar.charCodeAt();
  if (StringChar.length != 1) {
    return "Not a character"
  }
  if (charCode >= 65 && charCode <= 90) {
    return "Uppercase"
  } else if (charCode >= 97 && charCode <= 122) {
    return "Lowercase"
  } else if (charCode >= 48 && charCode <= 57) {
    return "Digit" 
  } return "Special Character"
}
