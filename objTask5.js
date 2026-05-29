let myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
};

const Keys = Object.keys(myObject);

for(let key of Keys){
    console.log("Key: " + key + " | type: " + typeof(myObject[key]));
}