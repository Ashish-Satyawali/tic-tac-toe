let btn=document.querySelectorAll(".box");
let win =document.querySelector(".win");
console.dir(btn);
let pre="O";
let winner;
const winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function showwinner(winner){
    win.innerText=`Congratulations,Winner is ${winner}`;
    win.classList.remove("hide");
}
let count=1;
function draw(){
    if(count==9 && win.innerText==""){
        win.innerText="Game Draw ";
        win.classList.remove("hide");  
       
    } 
    else {
        count++; 
        console.log("count:",count);

    }
}
const chkWinner=()=>{
   
    for(let val of winPatterns){
        let val_1 = btn[val[0]].innerText;
        let val_2 = btn[val[1]].innerText;
        let val_3 = btn[val[2]].innerText;

        if(val_1 !="" && val_2 !="" && val_3 !=""){
            if(val_1 === val_2 && val_2 === val_3){
                winner=val_1;
                showwinner(winner);
                for(let i=0;i<btn.length;i++){
                    btn[i].disabled=true;
                }        
            }
        }
          
    } 
    draw();      
}


for(let i=0;i<btn.length;i++)  {
    btn[i].addEventListener("click",()=>{

        if(pre==="O"){
            btn[i].innerText="X";
            pre="X";
        }
        else{
            btn[i].innerText="O";
            pre="O";
        }
        btn[i].disabled=true;
        chkWinner();
    });
}


let reset=document.querySelector("#reset");
reset.addEventListener("click",()=>{
    for(let i=0;i<btn.length;i++){
        btn[i].disabled=false;
        btn[i].innerText="";
        
        
    }
    count=1;
    console.log(count);
    win.innerText="";
    win.classList.add("hide");
});



