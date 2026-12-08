function elapsedTime(now){
    const start = Date.UTC(1818, 0, 1);
    const time = Math.max(start, now.getTime());
    const date = new Date(time);
    const years = date.getUTCFullYear() - 1818;
    const anniversary = Date.UTC(date.getUTCFullYear(), 0, 1);
    const remainder = Math.floor((time - anniversary) / 1000);
    return {
        years,
        days: Math.floor(remainder / 86400),
        seconds: remainder % 86400
    };
}

const yearsText = document.getElementById('years');
const daysText = document.getElementById('days');
const secondsText = document.getElementById('seconds');

function updateClock(){
    const elapsed = elapsedTime(new Date());
    yearsText.textContent = elapsed.years;
    daysText.textContent = elapsed.days;
    secondsText.textContent = elapsed.seconds;
}

updateClock();
setInterval(updateClock, 1000);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateClock();
});
