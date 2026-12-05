// Map-Reduce-Functions   ==> Map function square of given array

// => Print square of given array, In simple method:
let a1 = [1, 13, 5, 7, 11];
let a2 = [];
for (let index = 0; index < a1.length; index++) 
{
    const element = a1[index];
    a2.push(element**2);
}
 console.log(a2);

// By mapping here we use arrow function  Map function will also aquare array element

a2 = a1.map((element /* index, array => we can also use here*/)=>{
    return element**2;
})

