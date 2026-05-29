// Object Declaration:
const mobile = {
    brand   : 'samsung',
    price   : 25000,
    color   : 'black',
    camera  : '12mp',
    isNew   : true
}

//get Properties and their value of an object using loop
console.log("Type 1: Get Each Properties Of An Object:");
for(const prop in mobile){
    console.log(prop + " : " + mobile[prop]);
}

console.log("================================");

// get properties and their Value using Object.key() method:
console.log("Type 2: Using Object.key() Method Get Each Properties and their Value");
const keys = Object.keys(mobile);

for(const key of keys){
    console.log(key + " : " + mobile[key]);
}

