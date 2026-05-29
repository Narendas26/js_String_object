const college = {
    name    : 'vnc',
    class   : ['11', '12'],
    events  : ['science fair', 'bijoy dibos', '21 Feb'],
    // child object inside parent object
    unique  : {
        color   : 'blue',
        // Another child object inside child object
        result  : {
            gpa     : 5,
            merit   : 'top'
        }
    }
}

//Get Full Object: 
console.log("Get Full Object:"); 
console.log(college);
console.log(typeof(college));

console.log("================================"); 

// Get Child Object From Parent Object:
console.log("Get Child Object From Parent Object:");
console.log(college.unique);
console.log(typeof(college.unique));

console.log("================================");

// Get Object's Normal Properties:
console.log("Get Child Object's Properties:");
console.log(college.unique.color);
console.log(typeof(college.unique.color));

console.log("================================");

// Get Object's Object Properties:
console.log("Get Child Object's Object:"); 
console.log(college.unique.result);
console.log(typeof(college.unique.result));

console.log("================================");

// Get Leaf Level Properties:
console.log("Get Leaf Level Properties");
console.log(college.unique.result.merit);
console.log(typeof(college.unique.result.merit));

console.log("================================");

// Set Leaf Level Properties:
college.unique.result.merit = 'Top Top Top Most';

// After Set Leaf Level Properties:
console.log(college.unique.result.merit);

console.log("================================");

// Set Properties Value:
college.events[1] = 'Bijoy Dibos';

// After Set Properties:
console.log(college.events);



