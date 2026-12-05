// Arrays and Functions in array in JavaScript
let arr = [1, 2, 3, 4, 5];
console.log(arr);
console.log(arr[2]);
// Changing values in Array
arr[3]=233;
console.log(arr);

// Changing Array into String
console.log(arr.toString)
// Join method in arrays
console.log(arr.join(" and "));


// Loops on Arrays in JavaScript
let a = [1, 93, 5, 6, 83];
for (let index = 0; index < a.length; index++) 
    {
    const element = a[index];
    console.log(element);
}
console.log(a);

// For Each Loop ==> It will provide the thing which we will sey like it can pront all value and index of that value also complerte array in same line but we can also print any two of them.

a.forEach((value , index , arr)=>
    {
    console.log(value, index, arr);
})

// for-in Loop for Object
let obj=
{
    a:1,
    b:2,
    c:3
}
// for-in function for arrays and objs
for (const key in obj)
     {
    if (!Object.hasOwn(obj, key)) continue;
    const element = obj[key];
    console.log(element);
    // and if i say to give keys and elements both it can 
    console.log(key, element);  
}
// for-of loop is also for Arrays,
for (const value of a ) 
    {
    console.log(value);
    //  we can use word element as well in place of value. It works like simple if.
}


