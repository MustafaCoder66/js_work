 function genratedPass(){


let str = "skajfsdnvkfv"
let pass = ""
let passlenght = "12"

for(let i = 0; i < passlenght; i++){
    let random = Math.floor(Math.random()* str.length)
    pass = pass + str[random];
} 
alert("genrated password --> " + " " + pass)
}