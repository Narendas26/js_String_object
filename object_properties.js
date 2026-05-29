// Some Object Related Works:

// Declare an object:
const person = {
    name: "Naren Das",
    age: 25,
    profession: 'developer',
    salary: 25000,
    married: true,
    'fav Places' : ['Bandarban', 'saintmartin', 'kuakata']
}

// Console the full object:
console.log("Print Full Object:");
console.log(person);

// console (get) seperate properties of object:
console.log("Print Objects properties separately: Type 1(dot notation)");
console.log(person.name);
console.log(person.age);
console.log(person.salary);
console.log(person.married);


// console (get) seperate properties of object:
console.log("Print Objects properties separately: Type 2(bracket notation)");
console.log(person["name"]);
console.log(person["age"]);
console.log(person["salary"]);
console.log(person["married"]);


//error statement: If there is any space in properties name then it should be write in [''] otherwise it generate error.
//console.log(person.'fav places');
// console (get) array properties from object:
console.log(person['fav Places']);