const x=10;
console.log("outside block scope "+x)
{
    const x=2;
    console.log("Inside block scope "+x)
}

// redeclaring

let name="Hero";
name="Nikesh";
name="Unish"// latest value overwrites the variable 
console.log(name)