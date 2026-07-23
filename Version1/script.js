const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(function(button){

    button.addEventListener("click",function(){

        let value = this.textContent;

        if(value=="C"){

            display.value="";

        }

        else if(value=="⌫"){

            display.value=display.value.slice(0,-1);

        }

        else if(value=="="){

            try{

                display.value=eval(display.value);

            }

            catch{

                display.value="Error";

            }

        }

        else{

            display.value += value;

        }

    });

});