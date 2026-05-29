const name = 'NAREN Das';
let count = 0;

for(const letter of name){
    if(letter.toLowerCase() === 'a'){
        count++;
    }
}

console.log("The number of a is : " + count);
