/* 
Use const when you declare:
A new Array
A new Object
A new Function
A new RegExp
*/

/*
The keyword const is a little misleading.

It does not define a constant value. It defines a constant reference to a value.

Because of this you can NOT:

Reassign a constant value
Reassign a constant array
Reassign a constant object
But you CAN:

Change the elements of constant array
Change the properties of constant object
*/
const cars=["Volvo","BYD","Deepal"];
// can access and change elements 
cars[0]="Toyota"
// can add elements to the array 
cars.push("MG")
// can print array 
console.log(cars)

// cannot reassign 
cars=["not a car ","new car","old car"]
console.log(cars)// type error

