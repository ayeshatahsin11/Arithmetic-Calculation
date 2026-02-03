// all calculative functions


const display = document.getElementById("display")

function handleOperation(input){
      display.value += input
}

function handleClear(){
    display.value = "" ;
}

function handleEvaluate(){
   try{
     display.value = eval(display.value)
   }catch(error){
       display.value = "Syntax Error"
   };
   
}