// ДАТА СВАДЬБЫ
const weddingDate = new Date("2026-07-20T15:00:00");

function updateTimer() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
}

setInterval(updateTimer, 1000);
updateTimer();

// КАЛЕНДАРЬ
document.getElementById("calendarBtn").onclick = () => {
    const url =
        "https://www.google.com/calendar/render?action=TEMPLATE" +
        "&text=Свадьба+Никиты+и+Яры" +
        "&dates=20260720T120000Z/20260720T200000Z" +
        "&details=Приглашаем+на+нашу+свадьбу" +
        "&location=Минск";

    window.open(url, "_blank");
};
