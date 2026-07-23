const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

button.addEventListener("click",()=>{

let value = button.innerText;

if(value==="AC"){

display.value="";

}

else if(value==="⌫"){

display.value=display.value.slice(0,-1);

}

else if(value==="="){

try{

let expression=display.value
.replace(/÷/g,"/")
.replace(/×/g,"*")
.replace(/−/g,"-");

display.value=eval(expression);

}
catch{

display.value="Error";

}

}

else{

display.value+=value;

}

});

});

document.addEventListener("keydown",(event)=>{

const key=event.key;

if("0123456789+-*/.%".includes(key)){

display.value+=key;

}

else if(key==="Enter"){

try{

display.value=eval(display.value);

}
catch{

display.value="Error";

}

}

else if(key==="Backspace"){

display.value=display.value.slice(0,-1);

}

else if(key==="Escape"){

display.value="";

}

});