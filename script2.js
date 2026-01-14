//get ids for secs and input
let s=document.getElementById("seconds");
let input=document.getElementById("value");
let pause=document.querySelector(".pause")
//initialise secs
let secs=0;
let timer=null;
function updateDisplay(){
    s.innerText=String(secs).padStart(2, "0");  //explained earlier.
}


function startTimer(){

    if(timer!=null) return;  //start doesnt work if timer is not null ie 0
   
    if (secs===0){
             secs=Number(input.value); //reads value only when starting fresh
            updateDisplay();
        }

    timer=setInterval(()=>{
        if (secs===0)
        {
            stopTimer();
            return;
        }
        secs--;
        updateDisplay();},1000)
        
}
function pauseTimer(){
     // if timer is running → pause
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
    pause.innerText = "Resume";
  } 
  
  // if timer is paused → resume
  else {
    startTimer();              // resume countdown
    pause.innerText = "Pause";
  }
}


function stopTimer(){
    clearInterval(timer);
    timer=null;
}

function resetTimer(){
    stopTimer();
    secs=0;
    updateDisplay();
}

//assigning functions to onclick, NOT calling them
document.getElementById("start").onclick=startTimer;
document.getElementById("stop").onclick=stopTimer;
document.getElementById("reset").onclick=resetTimer;
pause.onclick=pauseTimer;
