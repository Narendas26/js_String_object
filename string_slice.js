const address = 'andorkilla';

// Some Important String Functions: 

// Function 1: slice(start_index, end_index) --> slice start from start_index and end before end_index
const part = address.slice(2,5);
console.log(part);

// Function 2: split() 
const sentence = 'I am a good and hardworking person.';
console.log(sentence.split(' ')); //split sentence to an array. split condition : when encounters space remove the space and make array element

// Function 2: split() 
const friendsStr = 'Rahim,kahim,dahim,lahim,fahim,sahim';
const friends = friendsStr.split(',');
console.log(friends); //console full array
console.log(friends[2]); //console 3rd element of array
console.log(typeof(friends));

// Function 3: join()

const realFriends = [ 'Rahim', 'kahim', 'dahim', 'lahim', 'fahim', 'sahim' ];
console.log(typeof(realFriends));
console.log(realFriends);
console.log(typeof(realFriends.join())); // by default it join all element using comma and make a string
console.log(realFriends.join('|')); //  it join all element using | and make a string
console.log(realFriends.join('-')); //  it join all element using - and make a string

// Function 4: string jora dea
const first = 'Abid';
const last = 'Nabid';

// Method 1:
const fullname = first + last;
console.log(fullname);
// Method 2:
const fullname1 = first + ' ' + last;
console.log(fullname1);
// Method 3:
const fullname2 = first.concat(last);
console.log(fullname2);
// Method 4:
const fullname3 = first.concat(' ').concat(last);
console.log(fullname3);


// Function 5: include()
const nameStr = "Naren Das";
console.log(nameStr.includes('N')); //it returns true because it present on nameStr
console.log(nameStr.includes('X')); //it returns false because it not present on nameStr

