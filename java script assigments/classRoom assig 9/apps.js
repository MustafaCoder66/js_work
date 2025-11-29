
// let arr = prompt("bhaag ja")

// let returnVal = (arr.shift("yellow"))

// console.log(returnVal)






// start  ; end; change;

// variable initialize , condition , change 

// for(let i = 0; i < 100; i++){
// console.log("Test", i )
// }

// var cleanestCities = ["balochistan","sukker","karachi ", "chaynee", "lahore"]


// var cityToCheck = "Karachi"


// for (let i = 0; i < cleanestCities.length; i++){
//     // console.log(cleanestCities[i])


//     if(cityToCheck === cleanestCities[i]){
//     console.log("karachi cleanes city")
// }

// }

// var tableNum = prompt("likh num table bana dedunga")

// for(i = 1; i < 11; i++){
//     console.log(tableNum, "X", i, "=", tableNum*i)
// } 










// 20/10/2025

// function fulName () {
// var now = new Date();
// var theHr = now.getHours();
// var theMin = now.getMinutes();
// alert("Current Time :" + " " +theHr + ":" +theMin)
// }



// fulName()



// function myName () { 
// console.log("My Name is Hafiz")
// }
// myName()




// function fulName (a,b,c){
//     console.log(`My Name is ${a}`)
// }

// fulName("Rafay" , "Arman", "Umer")

// function sum (n1 , n2){
//     console.log( n1 + n2)
// }

// sum(12 , 14)

// function divide (n1 , n2){
//     let d = n1 / n2
//     return 120;
// }

// let  returnVal =  divide(1000 , 10)
// console.log("Retun value --> divide", returnVal + 2 )



// let arr = [];
// // let returnVal = arr.push("Mustafa")

// console.log(arr.push("mustafa"))



// function fulName (a,b,c){
//     console.log(`My Name is ${a}`)
// }

// fulName("Rafay" , "Arman", "Umer")

// function sum (n1 , n2){
//     console.log( n1 + n2)
// }


// function fullName (a,b,c,d,e) {
// console.log(`My Name is ${e }`)
// }

// fullName("Abdul" , "Rafay" , "Mustafa" , "Arman")

// function sum (n1 , n2)
// console.log( )











// 22/11/2025 


// function getFullName(name){
//     console.log(name)
// }

// getFullName()

// function addNumber(a = 12){
//     console.log(a + 22)
// }

// addNumber(78)


// var declare // declare 

// var declareAndInit = "12" //declare And Init
// var declareAndInit = "45" //declare And Init

// console.log(declareAndInit)

// declareAndInit = "Mustafa" //reintialize 


// let d; //declare

// d = "init"
// d = "reinit"

// console.log(d)

// const c = "cat";

// // c = "hourse"

// console.log(c + " " + "Caterpiler")

// function xyz (a,b){
//     if(a == undefined || b == undefined){
//         return alert("sahi he")
//     }

//     console.log(a("enter your name"), b("enter your age") )
// }

// xyz(prompt,prompt)

// const fn = function(){
//     return "arman"
// } 

// console.log(fn)


let dice = Math.floor(Math.random() * 6)
// console.log(dice)

switch(dice){
    case 1 : console.log("one")
    break;    
    case 2 : console.log("two")
    break;    
    case 3 : console.log("three")    
    break;    
    case 4 : console.log("four")    
    break;    
    case 5 : console.log("five")    
    break;    
    case 6 : console.log("six")    
    default : console.log("yar shi num to do")
}
// calculater  

function calculater (){
    let number = (prompt("Enter the number for multiplication table:"));
    let length = (prompt("Enter the length of the table:"));


console.log("Multiplication Table of", number )
for (let i = 1; i <= length; i++) {
  {console.log (number, "x" , i , "=" , number*i  )}

}
}

calculater()