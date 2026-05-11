
let don = 76;
console.log(don);
console.log(typeof don);

const Pi = 3.14;
console.log(typeof Pi);

let name = "Herry";
console.log(typeof name);

let fname = "s";
console.log(typeof fname);

const num = "6503";
console.log(typeof num);

let isPresent = true;
console.log(typeof isPresent);

let firstName;
console.log(typeof firstName);

let a = null;
console.log(typeof a);

a = 90;
console.log(a);
console.log(typeof a);

let result="5"+2;
console.log(result);
console.log(typeof result);

let ans=2+"5";
console.log(ans);
console.log(typeof ans);

let sum="5"-2;
console.log(sum);
console.log(typeof sum);

for (let i=1;i<=25;i++) {
    console.log(i);
}
for(let i=1;i<=20;i++){
    if(i==15){
        break;
    }
    console.log(i);
}
for(let i=1;i<=30;i++){
    if(i==16)   
    continue;
     console.log(i);
}

let age = 10;

if (age >= 18) {
    console.log("vote");
} else {
    console.log("not eligible");
}

let unit = 200;

if (unit >= 400) {
    console.log("Rs.800");
} else if (unit >= 300) {
    console.log("Rs.600");
} else if (unit >= 200) {
    console.log("Rs.400");
} else {
    console.log("free");
}

let Age=17;
let id=false;
if(Age>=18){
    if(id){
        console.log("allowed");
    }else{
        console.log("invalid id");
    }
}else{
    console.log("not allowed");
}

let mark = 80;
if (mark>= 90) {
    console.log("A grade");
}else if (mark>=80){
    console.log("B grade");
}else if (marks>=70){
    console.log("C grade");
}else if (mark>=60){
     console.log("F grade");            
}

let numb=65;
if(numb%2==0){
    console.log("Even"); 
}
else{
     console.log("Odd");
}

let day = 8;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;

  case 2:
    dayName = "Tuesday";
    break;

  case 3:
    dayName = "Wednesday";
    // break;

  case 4:
    dayName = "Thursday";
    break;

  case 5:
    dayName = "Friday";
    break;

  case 6:
    dayName = "Saturday";
    break;

  case 7:
    dayName = "Sunday";
    break;

  default:
    dayName = "Invalid day";
}

console.log("Today is " + dayName);

let time = "evening";  // Change to "day", "evening", or "night"

switch (time){
    case "Day":
    console.log(" Good Morning! It's day time.");
     break;

     case "evening":
    console.log(" Good Evening!");
     break;
case "night":
    console.log(" Good Night!");
     break;
     default:
        console.log("Invalid time entered")

}


let arr = [10, 20, 30, 40, 50];

console.log(arr);


console.log(arr[0]); 
console.log(arr[2]); 

arr[1] = 25;


console.log(arr.length);


for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}


arr.push(60);    
arr.unshift(5);   


arr.pop();        
arr.shift();   

//Array

let Arr = ["red", "yellow", "green", "blue", "black"];

console.log(Arr);

console.log(Arr[2]); 
console.log(Arr[5]);

Arr[1] = "pink";

console.log(Arr.length);


for (let i = 0; i < Arr.length; i++) {
    console.log(Arr[i]);
}

Arr.push("grey");    
Arr.unshift("silver"); 

Arr.pop();        
Arr.shift();

//Mixed array
let Ar = ["red", 3, "yellow",6, "green",true, "blue",false, "black", null];

console.log(Ar);

console.log(Ar[2]); 
console.log(Arr[5]);

Arr[1] = "pink";

console.log(Ar.length);


for (let i = 0; i < Ar.length; i++) {
    console.log(Ar[i]);
}

Ar.push("grey");    
Ar.unshift("silver"); 

Ar.pop();        
Ar.shift();

// 🔹 Create Object
let student = {
    name: "Arun",
    age: 20,
    course: "BCA"
};

console.log(student);

// 🔹 Access Values
console.log(student.name);      // dot notation
console.log(student["age"]);    // bracket notation

// 🔹 Update Value
student.age = 21;
console.log(student);

// 🔹 Add New Property
student.city = "Chennai";
console.log(student);

// 🔹 Delete Property
delete student.course;
console.log(student);

// 🔹 Object Length (keys count)
console.log(Object.keys(student).length);

// 🔹 Get All Keys
console.log(Object.keys(student));

// 🔹 Get All Values
console.log(Object.values(student));

// 🔹 Loop through Object
for (let key in student) {
    console.log(key + ": " + student[key]);
}

// 🔹 Check Property Exists
console.log("name" in student); // true/false

// 🔹 Normal Function (Function Declaration)
function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5


// 🔹 Function without Parameters
function greet() {
  console.log("Hello World");
}

greet();


// 🔹 Function with Default Parameter
function welcome(name = "Guest") {
  console.log("Welcome " + name);
}

welcome();           // Welcome Guest
welcome("kishore");  // Welcome kishore


// 🔹 Function Expression
let multiply = function (a, b) {
  return a * b;
};

console.log(multiply(2, 4)); // 8

// 🔹 Arrow Function (ES6)
let Sum = (a, b) => {
    return a + b;
};

console.log(Sum(5, 5)); // 10


// 🔹 Arrow Function (Short Form)
let square = x => x * x;

console.log(square(4)); // 16


// 🔹 Arrow Function without Parameters
let hello = () => console.log("Hello Buddy ,How are you");

hello();


// 🔹 Function Returning Value
function getName() {
    return "jose";
}

console.log(getName());

let person={
    name:"jose",
    greet:function(){
        console.log("Hello"+ this.name);
    }
};
person.greet();

//Arrow Function

let checkEvenOdd = num => 
    num % 2 === 0 ? "Even" : "Odd";
console.log(checkEvenOdd(18)); 
console.log(checkEvenOdd(10000));

//Function expression

let findLargest = (a, b) => 
    a > b ? a : b;
console.log(findLargest(36, 53));

// 🔹 Create Array
let ar = [10, 20, 30, 40, 50];

// 🔹 map() -> transforms each element
let doubled = ar.map(function (num) {
  return num * 2;
});

console.log(doubled); // [20, 40, 60, 80, 100]

// 🔹 map with arrow function
let Square = ar.map(num => num * num);

console.log(square); // [100, 400, 900, 1600, 2500]

// 🔹 filter() -> returns elements that match condition
let greaterThan20 = ar.filter(function (num) {
  return num > 20;
});

console.log(greaterThan20); // [30, 40, 50]

// 🔹 filter with arrow function
let evenNumbers = ar.filter(num => num % 2 === 0);

console.log(evenNumbers); // [10, 20, 30, 40, 50]

// 🔹 reduce() -> reduces array to single value
let SUM = ar.reduce(function (total, num) {
  return total + num;
}, 0);

console.log(SUM); // 150

// 🔹 reduce with arrow function
let product = ar.reduce((total, num) => total * num, 1);

console.log(product); // 12000000

//convert celsius to fahrenheit using map()

let celsiusTemps = [0, 10, 25, 30, 100];

let fahrenheitTemps = celsiusTemps.map(c => (c * 9 / 5) + 32);

console.log(fahrenheitTemps); // [32, 50, 77, 86, 212]

//filter failed students

let studentMarks = [85, 32, 75, 39, 90, 20];

let failedStudents = studentMarks.filter(mark => mark < 40);

console.log(failedStudents); // [32, 39, 20]

//Average mark using reduce()

let marks = [80, 90, 70, 65, 130];

let average = marks.reduce((total, mark) => total + mark, 0) / marks.length;

console.log(average); // 80

//filter 10-digits mobile numbers

let phoneNumbers = ["9876543210", "12345", "9000000001", "111222"];

let validNumbers = phoneNumbers.filter(num => num.length === 10);

console.log(validNumbers); // ["9876543210", "9000000001"]

//total shopping cart value using reduce()

let cart = [
  { item: "Laptop", price: 50000 },
  { item: "Mouse", price: 1500 },
  { item: "Keyboard", price: 2500 }
];

let totalValue = cart.reduce((sum, product) => sum + product.price, 0);

console.log(totalValue); // 54000

//find odd numbers using filter()

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let oddNumbers = numbers.filter(num => num % 2 !== 0);

console.log(oddNumbers); // [1, 3, 5, 7, 9]

//Add GST(18%) to prices using map()

let basePrices = [100, 200, 300];
let pricesWithGST = basePrices.map(price => price + (price * 0.18));
console.log(pricesWithGST); // [118, 236, 354]