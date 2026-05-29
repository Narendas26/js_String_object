// String Declaration:
const country = 'Bangladesh';
const division = "NewKhale";
const district = `B-Baria`;  //backtik
const thana = new String('Demra'); //Object Type

// Console the string:
console.log(typeof(country));
console.log(typeof(division));
console.log(typeof(district));
console.log(typeof(thana));


// Array Declaration:
const numbers = [54, 98, 78, 21, 65];
// Console Array Length:
console.log(numbers.length);

// Console array element:
console.log(numbers[1]);

// console array:
console.log(numbers);

// Array is mutable --> you can change
// Change element from specific index:
numbers[1]=11;

// console array: (After change)
console.log(numbers);


// Again String:
// Declaration:
const capital = "Dh aka";
// console string:
console.log(capital);
// console string length:
console.log(capital.length);
// console string element:
console.log(capital[0]);
console.log(capital[1]); 
console.log(capital[2]);
console.log(capital[3]);
console.log(capital[4]);
console.log(capital[5]);

// Try to change character in string:
console.log("Before Change :", capital);
// change action:
capital[1]='q';
// console string after change: (Not Possible to change)
// String is immutable --> Not Changeable
console.log("After Change (Not Possible to change) : ",capital); 


