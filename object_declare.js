// Declaration system 1: Object Literal 
console.log("Declaration system 1: Object Literal ");
const person1 = {
    name: "Naren Das",
    age: 25,
    profession: 'developer',
    salary: 25000,
    married: true,
    'fav Places' : ['Bandarban', 'saintmartin', 'kuakata']
}

// console full object:
console.log(person1);
console.log("Type: " + typeof(person1));

console.log("================================");

// Declaration System 2: Empty Object
console.log("Declaration system 2: Empty Object");

const person2 = {};

// Property Add in object:
person2.name = "Mithu Chowdhury";
person2.age = 25;
person2.married = true;

console.log(person2);
console.log("Type: " + typeof(person2));

console.log("================================");

// Declaration System 3: new object
console.log("Declaration system 3: new Object");

const person3 = new Object();

// Property Add in object:
person3.name = "Aniruddha Das";
person3.age = 5;
person3.married = false;

console.log(person3);
console.log("Type: " + typeof(person3));

console.log("================================");

console.log("Declaration System 4: Constructor Function");

// Constructor Function: This function construct object
function person(name, age, married){
    this.name = name;
    this.age = age;
    this.married = married;
}

// using new keyword make object from constructor function
const person4 = new person("Shyama", 1, false);
const person5 = new person("Joyonta", 15, false);

console.log(person4);
console.log(person5);
console.log("Type: " + typeof(person4));
console.log("Type: " + typeof(person5));

console.log("================================");

// Create Empty Object using Object.create()
console.log("Declaration System 5: Create Object Using Object.create() Function");
const person6 = Object.create({});

//Before add properties:
console.log("Before Add Properties: ");
console.log(person6);
console.log("Type: " + typeof(person6));

// Add Properties inside object:
person6.name = "Bimal Kanti Das";
person6.age = 62;
person6.married = true;

console.log("Before Add Properties: ");
console.log(person6);
console.log("Type: " + typeof(person6));

console.log("================================");

//Create Object Using Prototype:
console.log("Declaration System 6: Create Object Using Prototype:");

//Create Prototype:
const personPrototype = {
    country: "Bangladesh",

    greet: function(){
        console.log("Welcome To Bangladesh");
    }
}

// Create Object according to personPrototype
const person7 = Object.create(personPrototype);

// Print Person7 Object:
console.log("Before Add Properties: ");
console.log(person7);

// Add Own Properties to object Person7
person7.name = "Rikha Bairagi";
person7.age = 55;
person7.married = true;

// After Add Properties:
console.log("After Add Properties: ");
console.log(person7);

// Get Shared Properties from prototype:
console.log("Get Shared Properties from prototype");
console.log(person7.country); //They first Search inside object, if dont found then they visit prototype 
console.log(person7.greet)
