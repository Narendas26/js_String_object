const name = 'NAREN DasA';
let counta = 0, countA = 0;

for(const letter of name){
    if(letter === 'a'){
        counta++;
    }
    else if(letter === 'A'){
        countA++;
    }
}

console.log("The number of a is : " + counta);
console.log("================================");
console.log("The number of A is : " + countA);
