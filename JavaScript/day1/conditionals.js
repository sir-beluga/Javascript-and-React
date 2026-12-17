// let statuss="Can Drive";
// let age=15;
// if(age<18){
//     statuss="cannot drive"
// }
// console.log(statuss)

//  ~ chained if 

let Name="Kushal";
let city="Canada"
let Age=21;

if(Name=="Alice"){
    if(city=="US"){
        if(Age>20){
            console.log("can vote")
        }else{
            console.log("cannot vote")
        }
    }else{
        console.log("Not a US citizen")
    }
}else{
    console.log("Out of bounds")
    
}


// ! some code with logical operators 

let age1=20; 
let country2="China";
 if(age1>16 && country2=="Nepal"){
    console.log("Yeah you are eligible for driving licence in Nepal");
 }else{
    console.log("No data!!")
 }