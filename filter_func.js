// FILTER FUNCTION , used to filter some elements according to condition from arrays

const greaterThanSeven = (e)=>{
    if(e>7)
        {
            return true;
    }
    else{
        return false;
    }

}
// here we can use this function to filter our required output from given array

a2 =a1.filter(greaterThanSeven);
console.log(a2);
