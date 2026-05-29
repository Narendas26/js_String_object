const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

// Way 1:
console.log(Object.keys(student.physics)[2]);
console.log(student.physics.marks);

// Way 2
console.log(Object.keys(student.physics)[2]);
console.log(Object.values(student.physics)[2]);