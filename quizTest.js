let str = "Mississippi";

// search 'i' character start searching from index 3

/**
 * M i s s i s s i p p i
   0 1 2 3 4 5 6 7 8 9 10
 */

console.log(str.indexOf("i", 3));


const x = ""
if(!x.length){

    console.log("Hey");

}else{

    console.log("Hi");

}


const str1 = "Hello";
str1[0] = "h";  //This is not happend because string is imutable
console.log(str1); 



const person = {
    name: "Naren Das",
    age: 25,
    profession: 'developer',
    salary: 25000,
    married: true,
    'fav places' : ['Bandarban', 'saintmartin', 'kuakata']
}

console.log(person.color); //It returns undefined