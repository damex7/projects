//     const display = document.getElementById('display');
//     if (value === 'del') {
//         display.value = display.value.slice(0, -1);
//     } else if (value === 'AC') {
//         display.value = '';
//     } else {
//         display.value += value;
//     }
// }

// function multiply(x,y) {
//     const multiply = document.getElementById('multiply');   
//     if (x === 'x')
        
//     return x * y;

// }


let btns=document.querySelectorAll("button");
let speciakchaacter=["+","-","/","*","%","="];
let output="";
function printvalue(value){
    let display=document.getElementById("display");
    if(value==="=" && value!==""){
        output=eval(output.replace("%","/100"));
    }
    else if(value==="del"){
        output=output.slice(0,-1);
    }else if(value==="ac"){
        output="";
    }else {
        if(output=="" && speciakchaacter.includes(value)){
            return;
        }
        output+=value;

    }
    display.value=output

}
btns.forEach((btns)=>{
    btns.addEventListener("click",clickeventsbtn);
function clickeventsbtn(e){
   
   printvalue(e.target.dataset.value)
   
}
})

