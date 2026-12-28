let is24Hour = false;

const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
document.getElementById("timezone").textContent = userTimeZone;
const toggleBtn = document.getElementById("formatToggle");
toggleBtn.addEventListener("click", () => {
    is24Hour = !is24Hour;
    toggleBtn.textContent = is24Hour ? "Switch to 12H" : "Switch to 24H";
    updateAllClocks();
});
const worldCities = [
    { id: "london", timeZone: "Europe/London" },
    { id: "ny", timeZone: "America/New_York" },
    { id: "dubai", timeZone: "Asia/Dubai" },
    { id: "tokyo", timeZone: "Asia/Tokyo" }
];
function updateAllClocks() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let session = "";
    if (!is24Hour) {
        session = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours === 0 ? 12 : hours;
    }
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("time").textContent = `${hours}:${minutes}:${seconds}`;
    document.getElementById("ampm").textContent = session;

    const dateOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
    document.getElementById("date").textContent = now.toLocaleDateString("en-GB", dateOptions);

    worldCities.forEach(city => {
        const timeStr = now.toLocaleTimeString("en-US", {
            timeZone: city.timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: !is24Hour
        });
        const dateStr = now.toLocaleDateString("en-GB", {
            timeZone: city.timeZone,
            weekday: "short",
            day: "numeric",
            month: "short"
        });
        document.getElementById(`time-${city.id}`).textContent = timeStr;
        document.getElementById(`date-${city.id}`).textContent = dateStr;
    });
}
updateAllClocks();
setInterval(updateAllClocks, 1000);