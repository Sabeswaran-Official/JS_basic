// let a=3
// console.log(`A:${a}`)

let str1="Hi"
let str2="Ram"
const s=str1.concat(str2)
const ss=`${str1} ${str2}`
console.log(s)
console.log(ss)  
let str3=str2.charCodeAt(1)
console.log(str3)    
let a=[1,2,3]
b=a.reverse()
console.log(b)   

// Spread operator   -process like concat
let ar=[1,2,3]
let arr=[4,5,6]
ar1=[...ar,...arr]
console.log(ar1)  

let pwd_correct=false
if (pwd_correct){
    console.log("Logged in")
}
else{
    console.log("Wrong password")
    console.log("Cross -check your password")
}                
let a=3
let b=2
if (a>b){
    console.log(`${a} is greater`)
}
else{
    console.log(`${b} is smaller`)
}        
// Object in object ,also create array inside the array itself
let item={
    model:"redmi09",
    price:10000,
    categories:["electronics","mobiles"],
    dimensions:{
        length:10,
        breadth:4
    }
}
console.log(item.categories[1])
console.log(item.dimensions.length)

let alp=[1,2,3,4]
delete alp[1]
console.log(alp)   

let arr=[2,3,4]
function total(){
    let sum=0;
    for(let val of arr){
        sum=sum+val;
    }
    return sum
}
console.log(total())

function calculate(l,b,h){
    return l*b*h
}
console.log(calculate(2,1,3))

// Generators -- use yield keyword instead of return; * (asterisk) tells JavaScript that this is a generator, not a normal function.
function* generator(){
    let index=1;
    while(true){
        yield index++;
    }
}const gen=generator()        // output :
console.log(gen.next().value)    // 1
console.log(gen.next().value)    // 2

while(true){
    let num=prompt("Enter a number :")
    if (!isNaN(num)){
        break;
    }
}
let i=1;
do {
    console.log(`The no is ${i}`)
} while (i<1){
    console.log(`The number is ${i}`)
}
            // map  ,  reduce ,  filter
let arr=[2,3,4]                               //Map
let arr1=arr.map(x=>x*2)
console.log(arr1)
let input=[
    {name:"Ram",age:12},
    {name:"Sam",age:13},
    {name:"Dom",age:14}
]
let output=input.map(x=>x.age)
console.log(output)

let input=[2,3,4,5,6,7,8]                 //filter
let output=input.filter(x=>x<5)
console.log(output)

let input=[2,3,4,5,6]                  //reduce -use mini.2 parameters
let output=input.reduce((total,ele)=>total+ele)    //total->act as accumulator
console.log(output)

// Flat --> use to convert 2-dimensional array to 1-dimensional array
let arr=[[1,2,3],[4,5,6]]
console.log(arr.flat())

// Type conversion
a="125"
b=125
c=Number(a)
d=String(b)
console.log(`A:${a},${typeof a} ; B:${b},${typeof b} ; c:${c},${typeof c} ; d:${d},${typeof d}`)

//Ternary operator
const age=19
const result=age>=18?"Eligible":"Not eligible";
console.log(result)

//Nullish coalescing operator
a=23??"Null";
console.log(`A:${a}`)
b=null??123
console.log(`B:${b}`)

// concat the strings using slash( \ )
let string="The dog is dog \nThe cat is cat \nThe goat is goat"
console.log(string)

//Arrow function
let createCounter=()=>{
    count=0;
    return()=>{
        count++;
        return count;
    }
}
let counter=createCounter()
console.log(counter())
console.log(counter())

//ForEach
let input=[2,3,4,5,6,7,8]  
input.forEach((val)=>{
    console.log(val)
})

