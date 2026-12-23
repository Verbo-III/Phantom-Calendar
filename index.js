const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dateNow = new Date();
const viewDate = new Date(dateNow.getFullYear(), dateNow.getMonth(), 1);
let selected = null;
const grid = document.getElementById("grid");
const monthShown = document.getElementById("month");
const menuButton = document.getElementById("menuButton");
const menuContent = document.getElementById("menuContent");
let menuClose = true;
let menuButtonSelected;

// Change to Previous Month
document.getElementById("prev").onclick = function () {
    viewDate.setMonth(viewDate.getMonth() - 1);
    renderMonth();
}

// Change to Next Month
document.getElementById("next").onclick = function () {
    viewDate.setMonth(viewDate.getMonth() + 1);
    renderMonth();
}

renderMonth();

// Menu
menuButton.onclick = function () {
    const isOpen = menuButton.classList.contains("open");

    if (isOpen) {
        menuButton.classList.remove("open");
        menuContent.classList.remove("open");
        menuButton.classList.add("close");
        menuContent.classList.add("close");
    } else {
         menuButton.classList.remove("close")
         menuContent.classList.remove("close")
        menuButton.classList.add("open");
        menuContent.classList.add("open");
    }
}

// Month
function renderMonth() {
    // To Show the Month on the Banner
    const year = viewDate.getFullYear(), month = viewDate.getMonth();
    monthShown.innerHTML = monthNames[month].toUpperCase() + "<small>" + year + "</small>";

    grid.innerHTML = "";

    // To Show the Days Based on the Month

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const emptyTiles = document.createElement("div");
        emptyTiles.className = "day pad";
        grid.appendChild(emptyTiles);
    }

    for (let day = 1; day <= totalDays; day++) {
        const dayTiles = document.createElement("button");
        const dow = new Date(year, month, day).getDay();

        dayTiles.className = "day" + (dow === 0 || dow === 6 ? " weekend" : "");
        dayTiles.textContent = day;

        if (day === dateNow.getDate() && month === dateNow.getMonth() && year === dateNow.getFullYear()) {
            dayTiles.className += " today";
        }

        if (selected && selected.year === year && selected.month === month && selected.day === day) {
            dayTiles.className += " selected";
        }

        // For accessibility
        dayTiles.setAttribute("aria-label", day[dow] + ", " + monthNames[month] + " " + day + ", " + year)

        dayTiles.addEventListener("click", () => pick(year, month, day));
        grid.appendChild(dayTiles);
    }

    function pick(year, month, day) {
        selected = { year: year, month: month, day: day };
        document.getElementById("detailTitle").textContent = monthNames[month] + " " + day;
        document.getElementById("detailSub").textContent = days[new Date(year, month, day).getDay()] + ", " + year + ". Nothing Planned Yet";
        renderMonth();
        grid.querySelector(".selected").focus();
    }
}