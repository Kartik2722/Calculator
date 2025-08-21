const keySc = document.getElementsByClassName("keys-sc")[0];
const input = document.getElementById("text-ar");

const ope = ["x","/","+","-","%"];
const numeric = ["1","2","3","4","5","6","7","8","9","0","."];
// console.log(keySc);
keySc.addEventListener("click",(e)=>{
    if((e.target != e.currentTarget)){
      
        if(numeric.includes(e.target.textContent)){
            number(e.target.textContent);
        }
         
        if(ope.includes(e.target.textContent)){
            operators(e.target.textContent);
        }

        if(e.target.textContent === "C"){
            input.value = "";
        }

        if(e.target.textContent === "="){
            evaluate(input.value);
        }

         if(e.target.textContent === ""){
            let p = input.value;
            input.value = p.substring(0,p.length-1);
         }
        
}
});

function number(num){
            input.value+=num;
}
  

let sp = ["/","+","%","-","x"];
function operators(operator){
    let str = input.value;
    let str1 = str.length-1;
   
    // console.log(str,str1,str[str1]);
    if(Number(str[str1]) || str[str1] == 0){

        input.value+=operator;

    }else if(sp.includes(str[str1])){
        let a = str.substring(0,str.length-1) + operator;
        
        input.value = a;

    }

}

function evaluate(exp){
    exp = exp.replace(/x/g,"*").replace(/%/g,"/100*");
    let res = eval(exp);
    input.value = res;

}


