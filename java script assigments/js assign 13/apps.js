// // chap 26-30 question 1

// var num = +prompt("Enter a positive number:");

    
// console.log("number: " + num + "<br>");
// console.log("round off value: " + Math.round(num) );
// console.log("floor value: " + Math.floor(num));
// console.log("ceil value: " + Math.ceil(num) )

// // chap 26-30 question 2
                                
    
// let num = parseFloat(prompt("Enter a negative floating point number:"));

// console.log("Results");
// console.log(" Number: " + num );
// console.log(" Round off value: " + Math.round(num) );
// console.log(" Floor value: " + Math.floor(num) );
// console.log(" Ceil value: " + Math.ceil(num) );

// chap 26-30 question 3
// let num = (prompt("Enter any number"))

//     let Value = Math.abs(num)

//     console.log("The value of " + num + " is " + Value )


// chap 26-30 question 4


// let value = Math.floor(Math.random()* 9) + 1;

// console.log("Random value" + value)


// chap 26-30 question 5

// var Sikka = Math.floor(Math.random() * 2) + 1



//     if (Sikka === 1) {

//       console.log(Sikka + "Tails")

//     } else {

//       console.log(Sikka + "Heads")

//     }

// chap 26-30 question 6

// let num = Math.floor(Math.random()* 100) + 1;

// console.log(num)

// chap 26-30 question 7

 let userInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

    
    let weight = parseFloat(userInput);

    
    if (isNaN(weight)) {
      console.log("Invalid input. Please enter a valid weight.");
    } else {
      console.log("Your weight is " + weight + " kilograms.");
    }

// chap 26-30 question 8



// let number = prompt("Chose the 1-10")

// if(number == 4){
//     console.log("correct Answer")
// }

// else if (number == 1){
//     console.log("Thoda sa better guess")
// }

// else if (number == 2){
//     console.log("Thoda sa or Kareeb Ho rha He")
// }

// else if (number == 3){
//     console.log("Bas Ek Or Step Door He")
// }

// else if (number == 5){
//     console.log("Bas Ek Or Step Door He")
// }

// else if (number == 6){
//     console.log("Thoda sa or Try Karo")
// }

// else if (number == 7){
//     console.log("Kareeb Ho rha He")
// }

// else if (number == 8){
//     console.log("Thoda sa better guess")
// }

// else if (number == 9){
//     console.log("low guess")
// }

// else if (number == 10){
//     console.log("low guess")
// }

// else (
//     console.log("parhna nhi ata kia beta 1-10 likhna he")
// )

