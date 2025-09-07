let rock = document.querySelector(".rock");
let scissors = document.querySelector(".scissors");
let paper = document.querySelector(".paper");
let yourscore = document.createElement("div");
let pcscore = document.createElement("div");
yourscore.innerText = "0";
pcscore.innerText = "0";
document.querySelector(".yourscore").append(yourscore);
document.querySelector(".pcscore").append(pcscore);
let result = document.querySelector(".result");
result.innerText = "Let's Begin"
let yoursymbol;
let pcsymbol = Math.round(Math.random() * (3 - 1) + 1);
let pcScore = 0;
let yourScore = 0;
rock.addEventListener("click",()=>{
    yoursymbol = 1;
    if(pcsymbol==3){
        pcScore+=10;
        pcscore.innerText = `${pcScore}`;
        result.innerText = "You Lose!!";
    }
    else if(pcsymbol==1){
        pcScore+=5;
        yourScore+=5;
        pcscore.innerText = `${pcScore}`;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "Its a Draw";
        
    }
    else{
        yourScore+=10;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "You Win!!";
    }
    pcsymbol = Math.round(Math.random() * (3 - 1) + 1);
})
scissors.addEventListener("click",()=>{
    yoursymbol = 2;
    if(pcsymbol==1){
        pcScore+=10;
        pcscore.innerText = `${pcScore}`;
        result.innerText = "You Lose!!";
    }
    else if(pcsymbol==2){
        pcScore+=5;
        yourScore+=5;
        pcscore.innerText = `${pcScore}`;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "Its a Draw";
    }
    else{
        yourScore+=10;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "You Win!!";
    }
    pcsymbol = Math.round(Math.random() * (3 - 1) + 1);
})
paper.addEventListener("click",()=>{
    yoursymbol = 3;
    if(pcsymbol==2){
        pcScore+=10;
        pcscore.innerText = `${pcScore}`;
        result.innerText = "You Lose!!";
    }
    else if(pcsymbol==3){
        pcScore+=5;
        yourScore+=5;
        pcscore.innerText = `${pcScore}`;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "Its a Draw";
    }
    else{
        yourScore+=10;
        yourscore.innerText = `${yourScore}`;
        result.innerText = "You Win!!";
    }
    pcsymbol = Math.round(Math.random() * (3 - 1) + 1);
})