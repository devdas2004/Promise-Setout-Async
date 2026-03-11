// let a = [1,2,3,4,5,6,7,8,9]
// console.log(a.at(4));
// console.log(a.concat("ww"));
// console.log(a.findIndex(3));
// console.log(a.findLast());
// console.log(a.join("jhg"));
// console.log(a.pop());
// console.log(a.length);
 //console.log(a.sort());
//console.log(a.toReversed());
// console.log(a.push(12));
// let b = [1,2,3,4,5,6,7,8,9]
// a.push(b)
// console.log(a);

//Rest opertor - used for storing multiple parameters
// function Add(a,...b) {
//     console.log(a,b);
// }
// Add(1,2,3,4,5)

//Spread operator
// let a = [1,2,3,4,5,6,7,8,9,10]
// console.log(...a);

// let Math={
//     Add:function(a,b) {
//         return a+b
//     },
//     Sub:function2(a,b) {
//         return a-b
//     },
//     Div:function3(a,b) {
//         return a/b
//     },
//     Mul:function5(a,b) {
//         return a*b
//     },
//     Mod:function6(a,b) {
//         return a%b
//     }

// console.log(Math.Add);
// console.log(Math.Sub);
// console.log(Math.Mul);
// console.log(Math.Div);
// console.log(Math.Mod);
// console.log(Math.Add);

let user={
    name: "Devdas",
    age:21,
    id:123,
    Biodata:{
        Dob:"06/04/2004",
        Place:"AP",
        Qualification:"Bsc"
    }
}
// console.log({...user});

const updateuser={
    ...user,city:"Blr"
}
console.log(updateuser);
