var name="somnath";
 name="rahul"; 
 console.log(name); // rahul


 let emp_name = "somnath wagh"; // string
 let age = 27; // number
 let isEmployee = true; // boolean 
 let city; // undefined
 let salary = null // null
 let marks = [80,90,100]; // array

 console.log(typeof emp_name); // string
 console.log(typeof age); // number 
 console.log(typeof city); // undefind
 console.log(typeof salary); // null
 console.log(typeof marks); // array
 
 // operators 
 // arithmatic 
 //
 
 let a = 5;
 let b = 38;
 console.log("addition is ", a + b); // addition is 43
 console.log("substraction is ", b - a); // substraction is 33
 console.log("multiplication is ", b*a); // multiplication is 190
 console.log("division is ", b/a); // division is 7.6
 console.log("reminder is ", a%b ); // reminder is 5
 console.log("power is ", a * a); // power is 25

 // comparision

 console.log(10 =="10"); // true
 console.log(10 === "10"); // false
 console.log(10 > 5); // true
 console.log(10<5); // false
 console.log(10 !=5); // true

 // logical 
 let agee = 27

 console.log(agee > 18 && agee < 30); // true
 console.log(agee > 18 || agee < 30); // true
 console.log(!(agee > 18)); // false

 // turnery operators
let result = agee > 18 ? "adult" : "student";
 console.log("turnery operators result is", result); // turnery operator result is adult


 // Conditional statements

 if (agee >=18)
 {
    console.log("you can vote");
 }


if(agee >=18)
{
    console.log("you can drive");
}
else
{
    console.log("you can not drive");
    
}
 
// else if 
// use this when you have multiple conditions
let percentage = 76;

if(percentage >=90)
{
    console.log("O+");
}
else if(percentage >=75 && percentage <=89)
{
    console.log("Distingsion");
}
else if(percentage >=75 && percentage <=89)
{
    console.log("Distingsion");
}
else if(percentage >=60 && percentage <=74)
{
    console.log("First Class");
}
else if(percentage >=50 && percentage <=59)
{
    console.log("Second Class");
}
else if(percentage >=35 && percentage <=49)
{
    console.log("pass");
}
else
{
    console.log("fail");
}

// switch statements
// use switch when you want to compare one value with multiple possible values

let day = 1;
switch (day)
{
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break
    case 3:
        console.log("wednesday");
        break
    default:
        console.log("invalid day");
}


// Loops 
// loops are used to execute the same code multiple times

// for loop
for(let a=1;a<=5;a++)
{
    console.log(a);   
} 

// white loop
// a while loop runs while its condition is true.

let i =1;
while(i <=5)
{
    console.log(i);
    i++;
}

// do while loop
// it executes at least once, even if the condition is false.
do
{
    console.log();
    i++;
} while (i <=5)

// for...of loop
// used to get values from arrays and other iterable objects

let fruits =["apple", "banana", "mango"];

for (let fruit of fruits)
{
console.log(fruit);
} 

// for in loop
// used to access keys of an object

let student={
    name:"somnath",
    age:27,
    city:"pune"
}

for(let key in student)
{
    console.log(key, student[key]);
    
}

// function
// a function is block of code that perform a particular task.

// normal function
function normal(){
    console.log("hello this is normal function");
    
}
normal();

// function with parameters
// parameters are variable that receive values.

function fun_para(empname)
{
    console.log("hello this is function with parameters", empname);
}
fun_para("somnath");
fun_para("ajit");

// function with return
// return sends a result back from a function.

function add(a, b)
{
    return a+b;
}
let fun_return =add(35,62);
console.log(fun_return);

function calculatePrice(quantity, price) {
    return quantity * price;
}

let cal_price = calculatePrice(456, 65);

console.log(cal_price);

// arrow function
// arrow function are a shower way to write functions

const plus=(a,b) =>
{
    return a+b;
}
console.log(plus(10,20));
// short arrow function
// when there is only one expression, you can remove {} and return.

const plus1 = (a,b)=> a+b;
console.log(plus1(545,44));
// one parameter
const square = num => num * num;
console.log(square(41));


// callback function
// a callback is a function passed as an argument to another function.
// the receiving function can execute that callback later.
function call_fun(name, callback)
{
    console.log("hello", name);

    callback();  
}
function saybye()
{
    console.log("goodbye");
}

call_fun("somnath", saybye)

// higher order function
// a higher order function(HOF) is a function that does at least one of these:

function calculate(a,b,operation)
{
    return operation(a,b);
}
function add(x,y)
{
return x + y;
}
function mult(x,y)
{
return x * y;
}
console.log(calculate(3256,436, add));
console.log(calculate(5644 , 55444, mult));



// array 
//array is an object type designed for storing data collection  

// 1 push()
// add one or more elements at the end of an array 
let fruitss =["apple", "banana"];
fruitss.push("mango");
console.log(fruitss);

//2 pop()
// Removes the last element form an array.
let pop_fruit=["a","b","m"];
pop_fruit.pop();
console.log(pop_fruit);

// 3 unshift()
// add one or more array element at the biginnings of an array
let unshif_fruit=["a","b","c","d","e","f","g"];
unshif_fruit.unshift("z","cc");
console.log(unshif_fruit);

// 4 shift()
// removes the first element from an array
let shift_fruit=["a","b","c","d","e","f","g"];
shift_fruit.shift();
console.log(shift_fruit); // [ 'b', 'c', 'd', 'e', 'f', 'g' ]


 
// //5 map()
// // Create a new array by performing an operation on every element.
// let map_array = [45,52,54,62,21];
// let result_map_array=map_array.map(num=> num*2);
// console.log(result_map_array);

// // 6 filter()
// // create a new array contaning elements that satisfy a condition.
// let filter_array=[10,12,14,16,18,20]
// let result_filter_array=filter_array.filter(num=>num > 14);
// console.log(result_filter_array);






//// STRING METHOD ///////////////////////////
// Strings are for storing text.
// string is used to store text.

// 1 length
// return the total number of caracter includeing space 
let str1= "HeLLo SoMnaTh"
console.log(str1.length); // 13
// 2 toUpperCase
// convert all letters into capital letters
console.log(str1.toUpperCase()); // HELLO SOMNATH
// 3 toLowerCase
// convert all letters into lower case
console.log(str1.toLowerCase());
// 4 charAt()
// return the character at a given position (index)
console.log(str1.charAt(0));
console.log(str1.charAt(2));
console.log(str1.charAt(4));
console.log(str1.charAt(6));
// 5 at
// returns the characters at a specafic index. it also support nigative indexing
console.log(str1.at(2));
console.log(str1.at(2));
console.log(str1.at(-2));
console.log(str1.at(-1));
// 6 indexOf()
// return the first position of a character or world in a string
console.log(str1.indexOf("h"));
console.log(str1.indexOf("H"));
console.log(str1.indexOf("e"));
console.log(str1.indexOf("S"));
console.log(str1.indexOf("o"));
console.log(str1.indexOf("SoMnaTh"));
// 7 lastIndexOf()
// return the last position of a character or word
console.log(str1.lastIndexOf("SoMnaTh"));
// 









////// OBJECT ///////////////
// an object store data in key- value pairs.
let obj_student = {
    name:"somnath wagh",
    age:27,
    city:"pune"
}
console.log(obj_student);
// what is object method 
// a method is simply a function inside an object.
let obj_method={
    name:"somnath",
    age:27,
    greet:function()
    {
        console.log("hello welcome");
    }
};

obj_method.greet();

// important 
// 1 Object.keys()
// return all object key in an array

let obj_keys={
    name:"somnath",
    age:27,
    city:"pune"
};
console.log(Object.keys(obj_keys));

// 2 Object.values()
// return all object values in an array.
console.log(Object.values(obj_keys));

// 3 Object.entries()
// Returns all keys and values as nested arrays.
console.log(Object.entries(obj_keys));

// 4 Object.assign()
// Copies properties from one object to another.
let obj_assign ={
    name:"somnath wagh"
};
let details = {
    age:27,
    city:"pune"
};
let obj_assign_result = Object.assign(obj_assign, details);
console.log(obj_assign_result);

// 5 Object.freeze()
// prevents adding , deleting, or changing existing properties.
let obj_freeze = {
    name: "somnath wagh",
    age: 30
};
Object.freeze(obj_freeze);
obj_freeze.name = "amit";
obj_freeze.city = "pune";
console.log(obj_freeze);

// 6 Object.seal()
// Allows changing existing values but prevents adding or deleting properties.
let obj_seal={
    name:"somnath B Wagh",
    age:29
};
Object.seal(obj_seal);
obj_seal.name="abc";
obj_seal.city="pune";
delete obj_seal.age;
console.log(obj_seal);



////// DESTRUCTURING ////////////
// Destructuring is a feacture that allows us to extract values from arrays or objects and store then in variable easily

// 1- Array Destructuring 
// Array Destructing extracts values based on the positions 
const arr_fruits=["aa", "bb","cc"];
const [first, second, third]= arr_fruits;
console.log(first);
console.log(second);
console.log(third);

// 2 -Object Destructuring
// Object Destructuring extracts values using property names

const arr_stud={
    stud_name:"somnath",
    age:27,
    course:"javascript"
}

const {stud_name, course} = arr_stud;
console.log(stud_name);
console.log(course);
//console.log(age);

// 3- Nested Destructuring
// When an Object contains another object, we can extract nested values.
const arr_nested={
    arr_name:"somnath",
    arr_address:{
        arr_city:"pune",
        state:"MH",
    }
    
};
const { arr_address:{arr_city, state}} = arr_nested;

console.log(arr_city);
console.log(state);
// console.log(arr_name);

///4- Rest Operator
// The rest operator...collects remaning values

// array example 
const arr_num =[10,20,30,40,50,60,70];
const [arr_fisrt, arr_second,...arr_other] = arr_num;
console.log(arr_fisrt);
console.log(arr_second);
console.log(arr_other);

// Object Example
const arr_obj_exmp={
    arr_obj_exmp_name:"somnath",
    arr_obj_age:27,
    course_name:"js"

} 

const {arr_obj_exmp_name, ...Otherdetails} =  arr_obj_exmp;
console.log(arr_obj_exmp_name);
console.log(Otherdetails);

// 5- Destructuring Functions
// imp
function displayuser({name, age, state,course})
{
    console.log(name);
    console.log(age);
}
displayuser({
    name:"swagh",
    age:27
});


/////// SPREAD OPERATORS //////
// The Spread Operators is used to spread (expand) the elements of an array or properties of an object.

// 1 spread operators with arrays 
const sp_fruits = ["aaa","bbb","ccc"];
console.log(...sp_fruits);

// 2 copy of array
const sp_numbers=[20,40,60,80,100];
console.log(...sp_numbers);

// 3 combine two array 
const boys=["somnath", "akash", "vitthal", "tejas"];
const girls=["sana", "manisha","dyanu"];
console.log(...boys,...girls);

// 4 add new elements an array
const sp_add=[10,20,30];
const sp_add_result=[...sp_add, 40,50];
console.log(sp_add);
console.log(sp_add_result);
// 5 spread operators with objects
const sp_operator ={
    name:"somnath_baban_wagh",
    age:27
}
const sp_operator_result={...sp_operator};
console.log(sp_operator_result);
console.log(sp_operator);

// 6 combine two object

const com_one ={
    name:"somnath_baban_wagh",
    age:27,
    address:"PUNE"
}

const com_two ={
    subject:"JS",
    country:"india",
    skil:"MERN STACK"
}

const sp_combine={...com_one, ...com_two}

console.log(sp_combine);
console.log(com_one);
console.log(com_two);

// update object properties
const update_object={
    name:"somnath_baban_wagh",
    age:27,
    address:"PUNE"
}

const result_update_object={...update_object, age:30, name:"wagh_somnath_baban"};

console.log(result_update_object);
console.log(update_object);

// spread operators in function calls 
const sp_opr_numbers =[15,20,25,30,351211];
function add(a,b,c,d,e)
{
    return a+b+c+e;
}
console.log(add(...sp_opr_numbers));



/// REST OPERATORS
// rest operators is used to collect multiple values and put them into a single array or object.

// 1 - rest operator with functions
function rest_add(...numbers)
{
    console.log(numbers);
}
rest_add(12,56,45,25);

// 2 add multiple numbers using rest operator

function mult_add(...mult_numbers)
{
    let total =0;

    for (let num of mult_numbers)
    {
        total = total +num;
    }
    return total;
}

console.log(mult_add(5,10,15,20));
console.log(mult_add(15,110,115,120));

// 3 - rest operator with normal parameter
function rest_student(name, ...marks)
{
    console.log(name);
    console.log(marks);
}
rest_student("wagh somnath", 45,95,58,64,46);

// 4 - rest operator with array destructuring
const rest_fruits=["dsf","gdhs","sgh","dhs"];

const[first_fruits, ...other_fruits]=rest_fruits;
console.log(rest_fruits);
console.log(first_fruits);
console.log(other_fruits);


// 5 -  rest operators with object destructing
const obj_des_student = {
    obj_des_name: "Rahul",
    age: 22,
    city: "Pune",
    course: "JavaScript"
};

const { obj_des_name, ...obj_details } = obj_des_student;

console.log(obj_des_name);
console.log(obj_details);

// rest operators with array destructing
const array_num =[12,54,32,52,65,25];
const[a1,b1,...other_numbers] = array_num;

console.log(a1);
console.log(b1);
console.log(other_numbers);

// TEMPLATE LITERALS
// template literals are used to create strings easily by using backtricks(` `)


const temp_name = "somnath";
const temp_age = 26;
const temp_last_name="Wagh"
const birth_year = 1999;

// 1 using template literals
console.log(`My name is ${temp_name} and my age is ${temp_age}`);

// 2 insert variable using ${}
console.log(`my first name is ${temp_name} and last name is ${temp_last_name}`);

// 3 template literals with expressions
console.log(`addition is ${temp_age + birth_year}`);

//Advantages of Template Literals

// 1 - Easy to insert variables into strings.
// 2 - No need for multiple + operators.
// 3 - Supports multiline strings.
// 4 - Supports mathematical expressions.
// 5 - Supports function calls and conditions.
// 6 - Makes code cleaner and easier to read.


// ES6 Interview Questions

// Here are some common interview questions:
// What is ES6 in JavaScript?
// What is the difference between var, let, and const?
// What are Arrow Functions?
// What are Template Literals?
// What is the difference between Spread and Rest Operators?
// What is Destructuring?
// What are Default Parameters?
// What are Promises?
// What is the difference between Map and Set?
// What is the difference between Normal Functions and Arrow Functions?
// What are JavaScript Modules?
// What is Symbol in JavaScript?



/// ( IMPORT / EXPORT ) MODULES ///
/// modules allows us to divide javascript code into multiple files and reuse that code in other files.
