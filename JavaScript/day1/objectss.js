const car={
    name:"Tesla",
    model:"V",
    year:"2024",
    color:"White"
}
car.color="Black"
car.year="2025"
console.log(car)

/*
even after being a const we can still alter the values but we cannot reassign the object just like we did with arrays.
*/
const car={
    name:"Mercedes Benz",
    model:"GLC 400 4MATIC",
    year:"2026",
    color:"White"
}
console.log(car)// syntax error: car has already been defined.
