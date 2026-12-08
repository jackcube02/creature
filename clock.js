// 기준: 1818-01-01 00:00:00 UTC. 방문자의 시간대와 무관하게 같은 시각을 사용합니다.
// years = 온전히 지난 해, days = 그 뒤 남은 날짜, seconds = 그 뒤 남은 초(0~86399).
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
// 백그라운드 탭에서 돌아왔을 때 즉시 실제 시간으로 갱신합니다.
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateClock();
});
