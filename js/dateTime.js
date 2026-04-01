function updateDateTime() {
    const now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");

    document.getElementById("clock").innerText = `${hours}:${minutes} `;

    const dateOptions = {
        day: "numeric",
        month: "long",
        weekday: "long",
        year: "numeric",
    };
    const dateString = now.toLocaleDateString("sv-SE", dateOptions);
    document.getElementById("date").innerText = dateString;
}
updateDateTime();
setInterval(updateDateTime, 10000);
