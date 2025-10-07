const characters = [ "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/" ];
let firstBox = document.getElementById("displayOne");
let secondBox = document.getElementById("displayTwo");

console.log(characters.length)


function generatePassword(){
  let char1 = Math.floor(Math.random()*characters.length);
  let char2 = Math.floor(Math.random()*characters.length);
  let char3 = Math.floor(Math.random()*characters.length);
  let char4 = Math.floor(Math.random()*characters.length);
  let char5 = Math.floor(Math.random()*characters.length);
  let char6 = Math.floor(Math.random()*characters.length);
  let char7 = Math.floor(Math.random()*characters.length);
  let char8 = Math.floor(Math.random()*characters.length);
  let char9 = Math.floor(Math.random()*characters.length);
  let char10 = Math.floor(Math.random()*characters.length);
  let char11 = Math.floor(Math.random()*characters.length);
  let char12 = Math.floor(Math.random()*characters.length);
  let char13 = Math.floor(Math.random()*characters.length);
  let char14 = Math.floor(Math.random()*characters.length);
  let char15 = Math.floor(Math.random()*characters.length);

  let char16 = Math.floor(Math.random()*characters.length);
  let char17 = Math.floor(Math.random()*characters.length);
  let char18 = Math.floor(Math.random()*characters.length);
  let char19 = Math.floor(Math.random()*characters.length);
  let char20 = Math.floor(Math.random()*characters.length);
  let char21 = Math.floor(Math.random()*characters.length);
  let char22 = Math.floor(Math.random()*characters.length);
  let char23 = Math.floor(Math.random()*characters.length);
  let char24 = Math.floor(Math.random()*characters.length);
  let char25 = Math.floor(Math.random()*characters.length);
  let char26 = Math.floor(Math.random()*characters.length);
  let char27 = Math.floor(Math.random()*characters.length);
  let char28 = Math.floor(Math.random()*characters.length);
  let char29 = Math.floor(Math.random()*characters.length);
  let char30 = Math.floor(Math.random()*characters.length);

  firstBox.textContent = characters[char1] + characters[char2] + characters[char3] + characters[char4] + characters[char5] +
  characters[char6] + characters[char7] + characters[char8] + characters[char9] + characters[char10] + 
  characters[char11] + characters[char12] + characters[char13] + characters[char14] + characters[char15]

  secondBox.textContent = characters[char16] + characters[char17] + characters[char18] + characters[char19] + characters[char20] +
  characters[char21] + characters[char22] + characters[char23] + characters[char24] + characters[char25] + 
  characters[char26] + characters[char27] + characters[char28] + characters[char29] + characters[char30] 
  
  
  
console.log(char14)
console.log(char13)
}




