// Today we read about data types in javascript.
let str="harshit"  // string
let a=10;          // number
let on=true;       // boolean
let bign=5743287482937685256872;  //bigint
console.log(typeof(bign));
let b;             //undefined
console.log(typeof(b));

let n=null;        //null 
console.log(typeof(n));  // give output object

const id1=Symbol("user_id");        //symbol 
//give uniqeness to the id1,id2.
const id2=Symbol("user_id");     
console.log(id1===id2);


console.log(typeof "Hello");   
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof {});
console.log(typeof []);
console.log(typeof function(){});
console.log(typeof Symbol("usern"));

// predict the output like questions
// let x=10
// let y=x
// x=50;          // here we x,y are primitive data types, which are copied by value.
// console.log(x);

let arr1=[1,2,3]
let arr2=arr1;
arr2.push(4);          // here arrays are non-primitive data types(objects),which are call by references.
console.log(arr1);

const ob1={
    name:"alex",age:17,
    naem:"ahrsh",age:22
}
const ob2={
    name:"alex",age:17,
    naem:"ahrsh",age:22
}
console.log(ob1===ob2);     //here the output is false because the memory references for ob1 and ob2 is difference







