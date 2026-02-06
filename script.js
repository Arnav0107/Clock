const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");
const digitalTime = document.getElementById("digitalTime");
const digitalDate = document.getElementById("digitalDate");

function updateClock(){
    const now = new Date();
    const second = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const secDeg = second*6;
    const minDeg = minutes*6+second*0.1;
    const hourDeg = (hours % 12) * 30 + minutes * 0.5;
    
    secondHand.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;


    // const h = hours<10 ? "0" + hours : hours;
    const m = minutes<10 ? "0" + minutes : minutes;
    const s = second<10 ? "0" + second : second;
    const h = hours%12 || hours;
    const period = hours >=12 ? "PM" : "AM";

    digitalTime.textContent = `${h}:${m}:${s} ${period}`;
    digitalDate.textContent = now.toDateString();
}

setInterval(updateClock,1000);
updateClock();