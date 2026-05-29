// All Premitive: (Basic / Primary Data Type)
// Number type data:
const age = 21;
// String type data:
const school = 'rifle square';
// Boolean type data:
const isPassed = true;

//Normal Undefined Variable
let isDeveloper;
console.log(isDeveloper);

// Array Data
const subject = ['Bangla', 'English', 'Physics', 'Math'];

// Some Object Related Works:

// Object Declaration:
// Object are non-primitive
const bottle = {
    brand: 'apple',  //Object Properties: They can be array, int, string, boolean, object e.t.c
    price: 45,
    color: 'white',
    isClean: false 
}

const subject_details = {
    name    : 'Biology',
    teacher : 'Joythosh Sir',
    examDate: '30 Feb',
    chapters: ['first', 'second', 'third'],
    // Object in Parent Object
    exams   : {
        name    : 'Final Exam',
        marks   : 100
    }
}

// Some Knowledge About Object:

// Object Declaration:
const person = {
    name: 'Anirudda',
    city: 'Bandarban'
}

// Fetch Single Data From Object Type 1:
console.log("Name: "+ person.name);
// Fetch Single Data From Object type 2: 
console.log("City: " + person['city']);

// Add New Properties:
person.age = 21;

// Console Full Object:
console.log(person);

// Change Properties Value of object:
person.city ="Chittagong";

// Console Full Object:
console.log(person);

// delete property from object:
delete person.age;

// Console Full Object:
console.log(person);


// Object With Function:
const car = {
    model: "BMW",
    color: "Black",
    price: 2500000,
    accelarate: function(){
        console.log("Accelaration is increasing...!");
    }
}

// Call Function From Object:
car.accelarate();
