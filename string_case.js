const school = 'RAJUK Uttara Model School';

// Some String Functions: 

// console original string:
console.log(school);
// make all string lowercase:
console.log(school.toLowerCase());
// make all string uppercase:
console.log(school.toUpperCase());


// Uppercase: ABCDEFG
// Lowercase: abcdefg

const subject = "Chemistry";
const book = 'chemistry';

// string compare using conditional statement:
if(subject === book){
    console.log("From If Block: I am reading book");
}
else{
    console.log("From Else Block: Hudai Hudai Page Ultai r dinner er jonnno wait kori");
}


// String compare using conditional statement + case conversion: System 1
if(subject.toLowerCase() === book.toLowerCase()){

  console.log("From If Block: I am reading book");
}
else{
    console.log("From Else Block: Hudai Hudai Page Ultai r dinner er jonnno wait kori");
}

// String compare using conditional statement + case conversion: System 2
if(subject.toUpperCase() === book.toUpperCase()){
    console.log("From If Block: I am reading book");
}
else{
    console.log("From Else Block: Hudai Hudai Page Ultai r dinner er jonnno wait kori");
}



// String compare 2:
const drink = ' water  ';
const liquid = " Water ";

if(drink === liquid){
    console.log("Both are same");
}
else{
    console.log("Both are not same");
}


// removing white space: using trim() --> remove white space from start and end of a string not from middle of a string
if(drink.trim().toLowerCase() === liquid.trim().toLowerCase()){
    console.log("Both are same");
}
else{
    console.log("Both are not same");
}
