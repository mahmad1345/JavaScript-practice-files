console.log("Hello World!");
alert("This is Ahmad's site");
var a = prompt("Enter your number:");
console.log("Your entered number is:"+a);

var istrue = confirm("Are you sure you want to leave this site and blast your computer");
if (istrue){
    console.log("your computer is blasting.");
}
else{
    console.log("your computer is not blasting.");
}

let a= 10;
let b= 34.6;
let c= null;
let d= true;
console.log(a,b,c,d );
console.log( typeof a ,typeof b , typeof c, typeof d );

let e = {
    "name" : "Ahmad Rao",
    "job title": "Software and web developer"
}
console.log(e);
console.log(typeof e);


e.salary = "∞";
console.log(e);
// console.log("Hello World!");
console.log("My name is Ahmad");
let age = prompt("Enter your age:")
 if(age<=14)
 {
    console.log("You can get a CNIC.");
 }
 else{
    console.log("You cannot get CNIC and Drive.")
 }
 console.log("Program is termainated!");

// Functions in JavaScript

function sum(a, b){
    // console.log(a+b);
    return a+b;
}

let h=4;
let i=19;
result1= sum(h,i);
console.log(result1);

// Arrow Function

const add1= (a,b)=>{
    return a+b;
}
result1= add1(h,i);
console.log(result1);

// Operations on Strings in JavaScript
let f = "Ahmad";
console.log(f[3]);
console.log(f.toLowerCase());
// Slicing in JS just like Python
console.log(f.slice(1,4));


let g= "Shakeel";
console.log(" My name is " + f + " and my best friend name is " + g );
// Uisng Hectics
console.log(`My name is ${f} and my best friend name is ${g}`);


