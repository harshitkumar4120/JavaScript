// Today we study about type conversion type coercion.

// type conversion:when we manually convert the type of datatype or we can it is explicit.
// let a="100"
// let b=Number(a);
// console.log(b);
// console.log(typeof(a));
// console.log(typeof(b));


//types of conversion
// Number()
// String()
// Boolean()


// truthy and falsy values
// truth=values that that become true when converted to boolean
let str="hii"
let bool=Boolean(str);
console.log(bool);
// some example which gives true wehn we convert them to boolean: "hii", "0", "false", [], {}, -1.
let arr=[]
let arrb=Boolean(arr)
console.log(arrb);



// falsy=values that become false when converted to boolean
let zero=0
let c=Boolean();
console.log(c);   
// some example which gives false wehn we convert them to boolean: 0, -0, 0n, NaN, null, undefined, "", false.


// type coercion: it is the automatic conversion of one datatype into another datatype by js or we can say that it is implicit.
console.log("10"+2);  // + performs the String concatenation.
console.log("10"-2);  //8
console.log("10"*2); // 20
console.log(10-true);  //9
console.log(10+false); //10
console.log(10*false);



// difference between === and ==
console.log("10"==10)    // only checks value
console.log("10"===10);  // also checks the data types of values

console.log();

// parseint: 
console.log(parseInt(3.14));  // only give 3







