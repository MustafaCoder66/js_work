// Pop     = remove from last
// shift   = remove from top
// push    = add 1 in  last
// unshift = add 1 in top
// splice  = add and remove and update from mid
// slice   = take values to copy it



                         // pop 

// remove from last

 let studentarr1 = [ "asad","Mustafa", "Rafay","Irfan","Rafayi" ]

 studentarr1.pop()

 console.log( "Pop -->",studentarr1)

                         // shift

// remove from top

 let studentarr2 = [ "asad","Mustafa", "Rafay","Irfan","Rafayi" ]

 studentarr2.shift()

 console.log("Shift -->",studentarr2)


                         // push 
                         
// add 1 in last 
                         
 let studentarr3 = [ "asad","Mustafa", "Rafay","Irfan","Rafay" ]

 studentarr3.push("rafayi")
  console.log("Push -->",studentarr3)
                         
                          // unshift

// add 1 in top
                                                    
 let studentarr4 = [ "asad","Mustafa", "Rafay","Irfan","Rafayi" ]
                          
   studentarr4.unshift("rafay ")
                          
 console.log("Unshift -->",studentarr4)



                       // splice 

// add and remove from mid 

let studentarr5 = ["Mustafa", "Irfan","Rafay" , "asad"]

console.log(studentarr5)

studentarr5.splice(1,2, )

console.log("Splice -->","Remove hoke mil rha he-->",studentarr5)


                         // slice 

// take values to copy it


 let studentarr6 = [ "asad","Mustafa", "Rafay","Irfan","Rafayi" ]

 console.log("Slice -->",studentarr6)

 let studentreturned = studentarr6.slice(0,3)

 console.log("slice -->","copies", studentreturned)