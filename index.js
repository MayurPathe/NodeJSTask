console.log("Hello World!");

var name = 'Mayur';
console.log(name);

let age = 25;
console.log(age);

const country = 'India';
console.log(country);

var name = 'Rahul'; // but it will not get an any error because 'var' allows redeclaration
console.log(name);      

// let age = 30; // This will cause an error because 'age' is already declared
// console.log(age);

// country = 'USA'; // This will cause an error because 'country' is a constant
// console.log(country);

//Arrow functions 

const add = (a, b) => {return a + b; }
console.log(add(5, 3)); 

const empmsg = (empname) => { return `Welcome ${empname} to the company!`; }
console.log(empmsg('Mayur'));
console.log(empmsg('Rahul'));

function value() {
    let z = 10;
    let x = 20;
    let y = z+ x;
    console.log(y);
}

value();
//console.log(value); // This will print the function definition, not the result of the function execution

const square = x => x * x; // Implicit return for single expression
console.log(square(5)); // Output: 25

const greet = () => "Hello";
console.log(greet()); // Output: Hello

const user = name => `hello ${name}`;
console.log(user('Mayur')); // Output: hello Mayur

const multiply = (a,b) => {
    return a * b;
}
console.log(multiply(4, 5)); // Output: 20

const number = [1, 2, 3, 4, 5];
number.map(n => n * 2);
console.log(number); // Output: [1, 2, 3, 4, 5] (original array remains unchanged)

setTimeout(() => console.log("This will be printed after 1 seconds"), 1000);