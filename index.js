const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dateNow = new Date();
const viewDate = new Date(dateNow.getFullYear(), dateNow.getMonth(), 1);
let selected = null;
const grid = document.getElementById("grid");
const detail = document.getElementById("detail");
const monthShown = document.getElementById("month");
const menuButton = document.getElementById("menuButton");
const menuContent = document.getElementById("menuContent");
const selMonth = document.getElementById("selMonth");
const selWeek = document.getElementById("selWeek");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
let mode = "week";
let weekAnchor = new Date();
const allTasks = JSON.parse(localStorage.getItem("tasksByDate")) || {};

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

// Change to Previous Month or Week
document.getElementById("prev").onclick = function () {
    if (mode === "month") {
        viewDate.setMonth(viewDate.getMonth() - 1);
    } else {
        weekAnchor.setDate(weekAnchor.getDate() - 7);
    }
    render();
}

// Change to Next Month or Week
document.getElementById("next").onclick = function () {
    if (mode === "month") {
        viewDate.setMonth(viewDate.getMonth() + 1);
    } else {
        weekAnchor.setDate(weekAnchor.getDate() + 7);
    }
    render();
}

// Select Month in Menu
document.getElementById("selMonth").onclick = function () {
    if (mode === "week") {
        viewDate.setFullYear(weekAnchor.getFullYear(), weekAnchor.getMonth(), 1);
    }
    mode = "month";
    render();
}

// Select Week in Menu
document.getElementById("selWeek").onclick = function () {
    weekAnchor = selected
        ? new Date(selected.year, selected.month, selected.day)
        : new Date();
    mode = "week";
    render();
}

render();

function render() {
    selMonth.classList.toggle("selectedMode", mode === "month");
    selWeek.classList.toggle("selectedMode", mode === "week");
    detail.classList.toggle("week", mode === "week");

    if (mode === "month") {
        renderMonth()
    } else {
        renderWeek();
    }

    showTasks();
}

// Render Month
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
        dayTiles.setAttribute("aria-label", days[dow] + ", " + monthNames[month] + " " + day + ", " + year);

        dayTiles.addEventListener("click", () => pick(year, month, day));
        grid.appendChild(dayTiles);
    }
}

function pick(year, month, day) {
    selected = { year: year, month: month, day: day };
    document.getElementById("detailTitle").textContent = monthNames[month] + " " + day;
    document.getElementById("detailSub").textContent = days[new Date(year, month, day).getDay()] + ", " + year + ". Nothing Planned Yet";
    render();
    grid.querySelector(".selected").focus();
}

// Render Week
function renderWeek() {
    const start = new Date(weekAnchor.getFullYear(), weekAnchor.getMonth(), weekAnchor.getDate() - weekAnchor.getDay());
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
    grid.innerHTML = "";

    let title;
    let sub;

    if ((start.getMonth() === end.getMonth()) && (start.getFullYear() === end.getFullYear())) {
        // if months and years are the same
        title = monthNames[start.getMonth()].toUpperCase();
        sub = start.getFullYear();
    } else if ((start.getMonth() !== end.getMonth()) && (start.getFullYear() === end.getFullYear())) {
        // if months are different but the years are the same
        title = monthNames[start.getMonth()].slice(0, 3).toUpperCase() + " - " + monthNames[end.getMonth()].slice(0, 3).toUpperCase();
        sub = start.getFullYear();
    } else {
        //if months and years are different
        title = monthNames[start.getMonth()].slice(0, 3).toUpperCase() + " - " + monthNames[end.getMonth()].slice(0, 3).toUpperCase();
        sub = start.getFullYear() + "-" + end.getFullYear();
    }
    monthShown.innerHTML = title + "<small>" + sub + "</small>";

    for (let i = 0; i < 7; i++) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();
        const dow = date.getDay();

        const dayTiles = document.createElement("button");

        dayTiles.className = "day" + (dow === 0 || dow === 6 ? " weekend" : "");
        dayTiles.textContent = day;

        if (day === dateNow.getDate() && month === dateNow.getMonth() && year === dateNow.getFullYear()) {
            dayTiles.className += " today";
        }

        if (selected && selected.year === year && selected.month === month && selected.day === day) {
            dayTiles.className += " selected";
        }

        // For accessibility
        dayTiles.setAttribute("aria-label", days[dow] + ", " + monthNames[month] + " " + day + ", " + year);

        dayTiles.addEventListener("click", () => pick(year, month, day));
        grid.appendChild(dayTiles);
    }
}

// Schedule Feature

// Builds keys (Call everytime keys are needed)
function dateKey(year, month, day) {
    return year + "-" + month + "-" + day;
}

function showTasks() {
    taskList.innerHTML = "";
    if (!selected) return;

    const key = dateKey(selected.year, selected.month, selected.day);
    const tasks = allTasks[key] || [];

    tasks.forEach(function (task, index) {
        createTaskElement(task, index);
    })
}

function addTask() {
    const task = taskInput.value.trim();

    if (!selected) {
        alert("Pick a day first.");
        return;
    }
    if (!task) {
        alert("Type a task first dumbass.");
        return;
    }

    const key = dateKey(selected.year, selected.month, selected.day);

    if (!allTasks[key]) {
        allTasks[key] = [];
    }
    allTasks[key].push(task);

    saveTasks();
    showTasks();
    taskInput.value = "";
}

addButton.addEventListener("click", addTask);

function createTaskElement(task, index) {
    const listItem = document.createElement("li");
    listItem.textContent = task;
    taskList.appendChild(listItem);

    const deleteButton = document.createElement("button");
    deleteButton.className = "deleteButton";
    deleteButton.textContent = "x";
    listItem.appendChild(deleteButton);

    deleteButton.addEventListener("click", function () {
        const key = dateKey(selected.year, selected.month, selected.day);
        allTasks[key].splice(index, 1);
        saveTasks();
        showTasks();
    })
}

function saveTasks() {
    localStorage.setItem("tasksByDate", JSON.stringify(allTasks));
    console.log("saved:", localStorage.getItem("tasksByDate"));
}