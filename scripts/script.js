// To-Do List

const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("task-collection");
const taskComplete = false;

initWeeklyTracker();


inputBox.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        if (inputBox.value === '') {
            alert("You must write something!");
        } else {
            addTaskToDOM(inputBox.value);
        }

        inputBox.value = '';
        saveData();
    }
});

function addTaskToDOM(taskText) {
    let li = document.createElement("li");
    li.classList.add('task');

    let check = document.createElement("span");
    check.classList.add("check-circle");

    let input = document.createElement("input");
    input.type = "text";
    input.classList.add("task-text");
    input.value = taskText;
    input.id = "listItem";

    let remove = document.createElement("i");
    remove.classList.add("fa", "fa-remove");
    remove.style.color = "#8C8C8C";
    remove.hidden = true;


    input.addEventListener("focus", () => {
        remove.hidden = false;
    });

    input.addEventListener('blur', () => {
        setTimeout(() => {
            if (!li.contains(document.activeElement)) remove.hidden = true;
            saveData();
        }, 0);
    });

    remove.addEventListener('pointerdown', (ev) => {
        ev.preventDefault();
        li.remove();
        saveData();
    });

    // save on blur or Enter inside task
    input.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            ev.preventDefault();
            input.blur();
        }
    });

    li.appendChild(check);
    li.appendChild(input);
    li.appendChild(remove);

    listContainer.appendChild(li);
};


listContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('check-circle')) {
        const li = e.target.closest('li');

        e.target.classList.toggle("checked");
        setTaskDone();
        displayTracker();

        setTimeout(() => {
            li.remove();
            saveData();
        }, 1000);
    }
}, false);

function saveData() {
    let tasks = [];
    document.querySelectorAll("#task-collection li").forEach(li => {
        const input = li.querySelector(".task-text");
        tasks.push({ text: input.value });
    });
    localStorage.setItem("data", JSON.stringify(tasks));
}


function showTask() {
    let tasks = JSON.parse(localStorage.getItem("data")) || [];
    listContainer.innerHTML = "";

    tasks.forEach(task => {
        addTaskToDOM(task.text);
    });
}

showTask();


// Settings exit/enter

document.querySelector('.settings-exit').addEventListener('click', function (e) {
    document.getElementById('settings').setAttribute("hidden", "");
});

document.querySelector('.mini-button, .fa-gear').addEventListener('click', function (e) {
    document.getElementById('settings').removeAttribute("hidden");
});

// Background code

const slot = document.querySelector(".slot");
const input = slot.querySelector('input[type="file"]');
const img = slot.querySelector("img");

window.addEventListener("load", () => {
    const savedImage = JSON.parse(localStorage.getItem("backgroundImage"));
    if (savedImage) {
        img.src = savedImage.base64Data;
        slot.classList.add("uploaded");
        setBackground(savedImage);
    }
});


input.addEventListener("change", () => {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();

        reader.onload = (e) => {
            const base64Data = e.target.result;

            img.src = base64Data;
            slot.classList.add("uploaded");

            let background = { base64Data: base64Data, darkness: rangeInput.value };

            localStorage.setItem("backgroundImage", JSON.stringify(background));


            setBackground();
        };

        reader.readAsDataURL(file);
    }
});

// setting background along with darkness levels
function setBackground() {
    const bg = document.querySelector(".background");
    const stored = JSON.parse(localStorage.getItem("backgroundImage"));

    if (stored) {
        bg.style.backgroundImage = `url(${stored.base64Data})`;
        bg.style.backgroundSize = "cover";
        bg.style.backgroundPosition = "center";
        bg.style.backgroundRepeat = "no-repeat";
        bg.style.filter = `brightness(${stored.darkness}%)`;
        img.style.filter = `brightness(${stored.darkness}%)`;
        rangeInput.value = stored.darkness;
        rangeOutput.textContent = stored.darkness;
    } else {
        bg.style.backgroundImage = 'none';
    }

}

slot.addEventListener("mouseenter", () => {
    if (slot.classList.contains("uploaded")) {
        slot.classList.add("delete-mode");
    }
});

slot.addEventListener("mouseleave", () => {
    slot.classList.remove("delete-mode");
});

slot.addEventListener("click", () => {
    if (slot.classList.contains("uploaded")) {
        img.src = "";
        slot.classList.remove("uploaded", "delete-mode");
        localStorage.removeItem("backgroundImage");
    }

    const bg = document.querySelector(".background");
    setBackground();
});


// "Weekly task streak" code
let weekStreak = []
let selectedIndex = null;
let tracker = JSON.parse(localStorage.getItem("weeklyTracker")) || [];

for (let i = 0; i < 7; i++) {
    weekStreak.push(document.getElementById(`d${i}`))
}

weekStreak.forEach((weekTile, index) => {
    weekTile.addEventListener("mouseenter", () => {
        if (weekTile.classList.contains("active")) {
            weekTile.classList.add("delete-mode");
        }
    });

    weekTile.addEventListener("click", () => {
        if (!weekTile.classList.contains("active")) return;
        pendingDelete = { type: "streak", index: index, button: "Delete" };
        deleteButton.textContent = pendingDelete.button;
        deleteMessage.textContent = "Are you sure you want to delete this marked day?";
        modal.show();
    });

    weekTile.addEventListener("mouseleave", () => {
        if (weekTile.classList.contains("delete-mode")) {
            weekTile.classList.remove("delete-mode");
            weekTile.classList.add("active");
        }
    });
});

function removeTile(index) {
    let trackerDates = JSON.parse(localStorage.getItem("weeklyTracker")) || [];
    if (index != null) {
        trackerDates.splice(index, 1);
        localStorage.setItem("weeklyTracker", JSON.stringify(trackerDates));
        weekStreak[index].classList.remove("active");
        initWeeklyTracker();
        displayTracker();
    }
}

function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // <--- return the string
}

function initWeeklyTracker() {
    const today = getTodayDate();
    let tracker = JSON.parse(localStorage.getItem("weeklyTracker")) || [];

    if (tracker.length === 0) {
        tracker.unshift({ date: today, done: false });
    } else if (tracker[0].date !== today) {

        tracker.unshift({ date: today, done: false });

        // keep streak only 7 days long
        if (tracker.length > 7) {
            tracker = tracker.slice(0, 7);
        }
    }

    localStorage.setItem("weeklyTracker", JSON.stringify(tracker));
}

function setTaskDone() {
    let tracker = JSON.parse(localStorage.getItem("weeklyTracker")) || [];
    const today = getTodayDate();

    if (tracker.length > 0 && tracker[0].date === today) {
        tracker[0].done = true;
    }

    localStorage.setItem("weeklyTracker", JSON.stringify(tracker));
}

function displayTracker() {
    let tracker = JSON.parse(localStorage.getItem("weeklyTracker")) || [];
    for (let i = 0; i < tracker.length; i++) {
        if (tracker[i].done) {
            weekStreak[i].classList.add("active");
        }
        else {
            weekStreak[i].classList.remove("active")
        }
    }
}

function checkNewDay() {
    const today = getTodayDate();
    let tracker = JSON.parse(localStorage.getItem("weeklyTracker")) || [];

    if (!tracker[0] || tracker[0].date !== today) {
        // new day? -> unshift today
        tracker.unshift({ date: today, done: false });
        if (tracker.length > 7) tracker = tracker.slice(0, 7);
        localStorage.setItem("weeklyTracker", JSON.stringify(tracker));
        displayTracker();
    }
}

setInterval(checkNewDay, 60 * 1000);

displayTracker();

