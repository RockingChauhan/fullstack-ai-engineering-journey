// problem code : 1 to check even or odd number

const number =7;

if  (number % 2 ===0){
    console.log(`${number} is an even number`);
} else {
    console.log(`${number} is an odd number`);
}

// problem code : 2 to check positive negative or zero


const num = 0;

if (num > 0){
    console.log(`${num} is a positive number`);
} else if (num < 0){
    console.log(`${num} is a negative number`);
} else {
    console.log(`${num} is zero`);
}


// problem code : 3 to check largest number between two numbers

const a = 40;
const b = 40;

if (a > b) {
    console.log(`${a} is the largest number`);
} else if (b > a){
    console.log(`${b} is the largest number`);
} else {
    console.log(`${a},${b} both are equal`)
}

// problem code : 4 to check largest of three numbers 

const x = 210;
const y = 125;
const z = 30;

if ((x >= y) && (x >= z)) {

    console.log(`${x} is greatest of three`)
} else if ((y >= x) && (y >= z)) {
    console.log(`${y} is greatest of all three`)
} else {
    console.log(`${z} is greatest of all three`)
}

// problem code : 5 to check divisiblity by 3, 5 and also by both 3 and 5

const num1 = 15;

if ((num1 % 3 === 0) && (num1 % 5 === 0)) {
    console.log(`${num1} is divisible by both 3 and 5`);
} else if (num1 % 3 === 0) {
    console.log(`${num1} is divisible by 3`);
} else if (num1 % 5 === 0) {
    console.log(`${num1} is divisible by 5`);
} else {
    console.log(`${num1} is not divisible by either 3 or 5`);
}