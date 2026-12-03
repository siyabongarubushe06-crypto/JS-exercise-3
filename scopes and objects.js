// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
    let localCount = 10;
    console.log("Inside function, localCount:", localCount);
    console.log("Inside function, globalCount:", globalCount);
}

demonstrateLocalScope();
// console.log(localCount);  // Uncomment to see the error: localCount is not defined

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    let localCount = 5;      // a new local variable
    localCount++;            // changes only the local one
    globalCount++;           // changes the global one
    console.log("Local after change:", localCount);
    console.log("Global after change:", globalCount);
}

modifyVariables();
modifyVariables();
console.log("Global outside the function:", globalCount);

// TODO: Create a Student constructor function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function () {
        return "Hi, I'm " + this.name + ", " + this.age + " years old, studying " + this.course + ".";
    };
}

// TODO: Create several student instances
const student1 = new Student("Thabo", 20, "Web Development");
const student2 = new Student("Lerato", 22, "Data Science");
const student3 = new Student("Sipho", 19, "Cyber Security");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());
console.log(student1);

// TODO: Create an object literal with nested properties
const school = {
    name: "Life Choices Academy",
    location: {
        city: "Cape Town",
        country: "South Africa"
    },
    courses: ["Web Development", "Data Science", "Cyber Security"],
    contact: {
        email: "info@lifechoicesacademy.com",
        phone: {
            office: "021 000 0000",
            mobile: "082 000 0000"
        }
    }
};

console.log(school.name);
console.log(school.location.city);
console.log(school.contact.phone.mobile);
console.log(school.courses[0]);