const sentence = "I am learning Web Dev.";

// Some String Functions: 

//reverse the string:
//Ans: .veD beW gninrael ma I

//Example for...of loop: Visit All Characters of an string 
console.log("Example 1 (for....of): Visit String:");
for(const letter of sentence){
    console.log(letter);
}

//Example for...of loop: Visit All Characters of an array
const numbers = [10, 20, 30];
console.log("Example 2 (for....of): Visit Array:");
for(const number of numbers){
    console.log(number);
} 

//Example for...in: visit all index of a hospital
console.log("Example 1 (for....in): Visit array and show index:");
for(const index in numbers){
    console.log(index);
}

//Example for...in: visit all character of a string
console.log("Example 2 (for....in): Visit all character(index) of a string:");
for(const character in sentence){
    console.log(character);
}

//Reverse string useing for....of:
console.log("Reverse String using for...of loop");
let reverse = '';
for(const letter of sentence){
    reverse = letter + reverse;
}
console.log(reverse);

//Reverse string using for loop:
console.log("Reverse String using for loop:");
reverse1 = "";
for(let i = 0; i<sentence.length; i++){
    reverse1 = sentence[i] + reverse1;
}
console.log(reverse1);

//Reverse string using shortcut:
console.log("Reverse String Using Built-in Function:");
const reversed = sentence.split('').reverse().join('');
console.log(reversed);
console.log(typeof(reversed));

/**
 * Split(): make string to array
 * reverse(): make array all element reverse
 * join(): join all array element to make a string
 */