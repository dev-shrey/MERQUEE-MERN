function sayBye(){
  console.log("Bye");
  
}

function sayTy(){
  console.log("Thanks");
  
}

function sayWc(){
  console.log("Welcome");
  
}

function greet(cb){
  console.log("Good Morning")
  cb()
}

greet(sayWc)


// function greetWithBye(){
//   console.log("Good Morning")
//   sayBye()
// }


// function greetWithThanks(){
//   console.log("Good Morning")
//   sayTy()
// }


// function greetWithWelcome(){
//   console.log("Good Morning")
//   sayWc()
// }


// greetWithBye()
// greetWithThanks()
// greetWithWelcome()



// HOF
function calc(x,y,operation){
  operation(x,y)
}


// callbacks
function add (a,b){
  return a+b
}

calc(10,20,add)
calc(10,20,sub)
calc(10,20,div)
calc(10,20,mul)
