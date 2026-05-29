const txt = "Capitalize Every first Letter of each word in a String";

const arr = txt.split(' ');

//console.log(Array.isArray(arr));

//console.log(arr);

let newArray = [];

for(word of arr){
   newArray.push(word.replace(word[0], word[0].toUpperCase()));
}

const updateTxt = newArray.join(' ');

console.log(updateTxt);

