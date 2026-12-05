// using Reduce Function, it will multiply previous index of element from other and will give all elements sum.
let a3=[1,2,3,4,5,6];
// let's make an arrow function
const reduce_func =(a,b)=>{
    return a*b;
      /*we make this cuz it will take two elements form a3 and return their product and then multiply that with next element of array*/
}
console.log(a3.reduce(reduce_func));
// it will give product of all elements of array