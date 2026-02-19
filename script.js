let time = 25 * 60; // seconds
let timer;
let isRunning = false;
let mode = "Work";
let sessions = 0;

/* UPDATE DISPLAY */
function updateDisplay(){
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

/* START */
function startTimer(){

  if(isRunning) return;

  isRunning = true;

  timer = setInterval(()=>{

    if(time > 0){
      time--;
      updateDisplay();
    }else{
      switchMode();
    }

  },1000);
}

/* PAUSE */
function pauseTimer(){
  clearInterval(timer);
  isRunning = false;
}

/* RESET */
function resetTimer(){
  clearInterval(timer);
  isRunning = false;
  mode = "Work";
  time = 25 * 60;
  updateDisplay();
  document.getElementById("mode").innerText = mode;
}

/* SWITCH MODE */
function switchMode(){

  clearInterval(timer);
  isRunning = false;

  if(mode === "Work"){
    mode = "Break";
    time = 5 * 60;
    sessions++;
    document.getElementById("sessions").innerText = sessions;
  }else{
    mode = "Work";
    time = 25 * 60;
  }

  document.getElementById("mode").innerText = mode;

  alert(`${mode} time started!`);

  updateDisplay();
}

/* INITIAL */
updateDisplay();
