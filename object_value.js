// Some Object Related Works:

const person = {
    name: "Naren Das",
    age: 25,
    profession: 'developer',
    salary: 25000,
    married: true,
    'fav places' : ['Bandarban', 'saintmartin', 'kuakata']
}


// Console Person Object:
console.log(person);

// Change (set) the value of properties:
person.salary = 30000;
person['age'] = 26;
person['fav places'] = ['Maldives', 'Bali', 'Pataya'];

// Console after change the value:
console.log(person);

// Console (get) value using external variable:
const keyName = 'profession';
console.log("Property Value Print Using External Variable: " + person[keyName]);

// set value in the property using external variable:
console.log("Property Value change using external Variable:");
const profName = 'profession';
person[profName] = 'devOps';

// Console after change the value:
console.log(person);

