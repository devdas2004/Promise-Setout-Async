//  const p=new Promise((resolve,reject)=>{
//     // resolve("The promise Fullfilled")
//     if(1>9){
//         resolve("Its greater")
//     }
//     else{
//         reject("I will reject the promise")
//     }
//  })
// //  console.log(p);
//  p.then((dta)=>{
//     console.log(dta);
//  }).catch((err)=>{
//     console.log(err);
// })

// console.log(1);
// console.log(2);
// console.log(3);
// setTimeout(() => {
//     console.log(4);
//     },2000);
// console.log(5);
// setTimeout(() => {
//     console.log(6);
//     },2000);

// async function Hlo() {
//     return "Charan"
// }
// Hlo().then((data)=>{
// console.log(data);
// }).catch((err)=>{
//     console.log(err);
// })

async function Hlo() {
    return "Charan"
}
const result=await Hlo()
console.log(result);
