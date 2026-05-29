// An Object:
const computer = {
    brand: 'Apple',
    price: 35000,
    processor: 'intel',
    hdd: '512gb',
    monitor: 'hp'
}

// Collect All Key as an array from object using object.keys() method
const keys = Object.keys(computer);

// console keys array:
console.log(typeof(keys));
console.log("All Keys are:");
console.log(keys);

// console all keys of this array:
console.log("All Keys from array: (Using for...of loop)");
for(let key of keys){
    console.log(key);
}

// console all keys and their value:
console.log("All keys from array and their values: (Using for...of loop)");
for(let key of keys){
    console.log(key + ":" + computer[key]);
}

//Collect All Keys Value as an array from object using object.values() method
const values = Object.values(computer);

// console Values array:
console.log(typeof(values));
console.log("All Values are:");
console.log(values);

// console all Values of this array:
console.log("All Values from array: (Using for...of loop)");
for(let value of values){
    console.log(value);
}

// Collect All Key and value pair as an array from object using object.entries() method
const keyValuePair = Object.entries(computer);

// console key-Values array:
console.log(typeof(keyValuePair));        //it show object becuase array is technically object
console.log(Array.isArray(keyValuePair)); //it returns true because it is an array where every key-value pair is also sub-array
//for inner key-value pair:
console.log(Array.isArray(keyValuePair[0])); //it returns true because it is also an arrray
console.log("All Key-Values are:");
console.log(keyValuePair);

