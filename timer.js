let milisecond = 0;
let second = 0;
let minute = 0;
let audio = new Audio('sound.mp3');
let laps = document.querySelector("#lap");
let ul = document.querySelector(".laps");
let stopTimer = document.querySelector("#stop");
let startbtn = document.querySelector("#start");
let resetTimer = document.querySelector("#reset");
let min;
let sec;
let mili;
let timer;

// functioon for timer start 
function timerStart(){
    if(!timer){
        timer = setInterval(() => {
            milisecond++;
            if(milisecond === 100){
                milisecond = 0;
                second++;
            }
            if(second === 60){
                audio.play();
                second = 0;
                minute++;
            }
             min = String(minute).padStart(2,"0");
             sec = String(second).padStart(2,"0");
             mili = String(milisecond).padStart(2,"0");

            document.querySelector(".display").textContent = `${min}:${sec}.${mili}`
            
        }, 10);
    }
}
// function for timer stop 
function timerStop(){
clearInterval(timer);
    timer = null;
}
// function for reset timer 
function timerReset(){
     clearInterval(timer);
    minute = 0;
    second = 0;
    milisecond = 0;
    document.querySelector(".display").textContent = `00:00.00`;
    ul.innerHTML = ``;
}
// function for laps count 
function lapsCount(){
    if(timer){
             let min = String(minute).padStart(2,"0");
            let sec = String(second).padStart(2,"0");
            let mili = String(milisecond).padStart(2,"0");



   let li = document.createElement("li");
   li.textContent = `${min}:${sec}.${mili}`
    ul.appendChild(li);
           }
}
startbtn.addEventListener("click",timerStart);
stopTimer.addEventListener("click",timerStop);
resetTimer.addEventListener("click",timerReset);
laps.addEventListener("click",lapsCount);





