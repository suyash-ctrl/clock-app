let h=document.getElementById("hours");
let m=document.getElementById("minutes");
let s=document.getElementById("seconds");

let hours=0;
let mins=0;
let sec=0;
let timer=null;

//convert int 0 to string with max length to 2 such as 2sec=02 sec.
function updateDisplay(){
    h.textContent=String(hours).padStart(2, "0");
    m.textContent=String(mins).padStart(2, "0");
    s.textContent=String(sec).padStart(2, "0");
}

//start the timer using learnt functions
function startTimer(){
    if (timer!=null) return;   //avoids override if timer is already running

    timer=setInterval(()=>{
        sec++;

        if(sec===60){
            sec=0;
            mins++;
        }

        if(mins===60){
            mins=0;
            hours++;
        }

        updateDisplay();
    },1000)
}

function stopTimer(){
    clearInterval(timer);
    timer=null;
}

function resetTimer(){
    stopTimer();
    hours=mins=sec=0;
    updateDisplay();
}

document.getElementById("start").onclick=startTimer;
document.getElementById("stop").onclick=stopTimer;
document.getElementById("reset").onclick=resetTimer;