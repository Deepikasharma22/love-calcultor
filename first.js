let boyName = prompt("enter boy name");
let GirlName = prompt("enter girl name");
let lovepercentage = Math.floor(Math.random()*101);

console.log("Love Calculator ❤️");
console.log("Percentage" , lovepercentage + "%");

if(lovepercentage >=80){
    console.log("True Love ❤️");
}

else if(lovepercentage >=60){
    console.log("Made for each other ✌️");
}

else if(lovepercentage >=20){
    console.log("Breakup done ☑️");
}

else{
    console.log("Mar jao ☠️")
}
// alert("Bhai tera kuch nii ho skta 😥")