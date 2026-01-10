loadCustomization();

const widgetColorInput = document.getElementById("widget-color-input");

const widgetTransparencySlider = document.getElementById("widget-transparency-input");
const widgetTransparencyOutput = document.getElementById("opacityRangeValue");

const widgetColorText = document.getElementById("widget-color");

const fontColorInput = document.getElementById("font-color-input");
const fontColorText = document.getElementById("font-color");




widgetColorInput.addEventListener("input", (e) => {
    const settings = loadCustomization();
    settings.widgetRGB = hexToRgb(e.target.value);
    applyCustomization(settings);
    saveCustomization(settings);
    widgetColorText.value = e.target.value;
});

fontColorInput.addEventListener("input", (e) => {
    const settings = loadCustomization();
    settings.fontColor = e.target.value;
    applyCustomization(settings);
    saveCustomization(settings);
    fontColorText.value = settings.fontColor;
});


// Widget transparency slider
widgetTransparencySlider.addEventListener("input", (e) => {
    const settings = loadCustomization();
    widgetTransparencyOutput.textContent = e.target.value;
    settings.widgetAlpha = e.target.value / 100;
    applyCustomization(settings);
    saveCustomization(settings);
});

widgetColorText.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const settings = loadCustomization();
        settings.widgetRGB = hexToRgb(e.target.value);
        applyCustomization(settings);
        saveCustomization(settings);
        const [r, g, b] = Array.isArray(settings.widgetRGB) ? settings.widgetRGB : settings.widgetRGB.match(/\d+/g);
        widgetColorInput.value = "#" + [r, g, b].map(n => (+n).toString(16).padStart(2, "0")).join("");
    }
});


fontColorText.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const settings = loadCustomization();
        settings.fontColor = e.target.value;
        applyCustomization(settings);
        saveCustomization(settings);
    }
});

// Background darkness

const rangeInput = document.getElementById('range4');
const rangeOutput = document.getElementById('rangeValue');

// Set initial value
rangeOutput.textContent = rangeInput.value;

rangeInput.addEventListener('input', function () {
    rangeOutput.textContent = this.value;

    let storedLightness = JSON.parse(localStorage.getItem("backgroundImage"));
    if (storedLightness) {
        storedLightness.darkness = this.value;
        localStorage.setItem("backgroundImage", JSON.stringify(storedLightness));
    }
    setBackground();
});


document.addEventListener("DOMContentLoaded", () => {
    const settings = loadCustomization();
    applyCustomization(settings);

    if (widgetColorInput && settings.widgetRGB) {
        const [r, g, b] = Array.isArray(settings.widgetRGB) ? settings.widgetRGB : settings.widgetRGB.match(/\d+/g);
        widgetColorInput.value = "#" + [r, g, b].map(n => (+n).toString(16).padStart(2, "0")).join("");
        widgetColorText.value = "#" + [r, g, b].map(n => (+n).toString(16).padStart(2, "0")).join("");

    }
    if (widgetTransparencySlider) {
        widgetTransparencySlider.value = settings.widgetAlpha * 100;

    }
    if (widgetTransparencyOutput) {
        widgetTransparencyOutput.textContent = settings.widgetAlpha * 100;
    }
    if (fontColorInput) {
        fontColorInput.value = settings.fontColor;
        fontColorText.value = settings.fontColor;
    }
});

function saveCustomization(settings) {
    localStorage.setItem("themeSettings", JSON.stringify(settings));
}

function loadCustomization() {
    const saved = localStorage.getItem("themeSettings");
    if (saved) {
        return JSON.parse(saved);
    }
    return {
        widgetRGB: "102, 102, 102", // default white
        widgetAlpha: 0.3,
        fontColor: "#ffffff"
    };
}

function applyCustomization(settings) {
    const root = document.documentElement;
    root.style.setProperty("--widget-rgb", settings.widgetRGB);
    root.style.setProperty("--primary-font-color", settings.fontColor);
    root.style.setProperty("--widget-opacity", settings.widgetAlpha);

}

function hexToRgb(hex) {
    var c;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
        c = hex.substring(1).split('');
        if (c.length == 3) {
            c = [c[0], c[0], c[1], c[1], c[2], c[2]];
        }
        c = '0x' + c.join('');
        return [(c >> 16) & 255, (c >> 8) & 255, c & 255];
    }
    throw new Error('Bad Hex');
}



// My Sites


const siteName = document.getElementById('site-name');
const siteAddress = document.getElementById('site-address');
const addSite = document.getElementById('add-site')
const bookmarkContainer = document.getElementById('bookmarks')
const addedSiteContainer = document.getElementById('site-list-container');

initBookmarks();

function initBookmarks() {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks"));

    if (!bookmarks || bookmarks.length === 0) {
        bookmarks = [
            { name: "Gmail", url: "https://gmail.com" },
            { name: "Notion", url: "https://notion.com" },
            { name: "Calendar", url: "https://calendar.google.com" }
        ];
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    }

    updateBookmarks();
}


function createBookmark(name, url) {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }

    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    let newBookmark = { name, url };

    bookmarks.push(newBookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    updateBookmarks();
}

function updateBookmarks() {
    bookmarkContainer.innerHTML = "";
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    bookmarks.forEach((bookmark) => {
        let li = document.createElement("li");
        let a = document.createElement("a");
        a.href = bookmark.url;
        a.textContent = bookmark.name;
        a.target = "_blank";
        li.appendChild(a);
        bookmarkContainer.appendChild(li);
    });

    displayList();
}

function deleteBookmark(index) {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    updateBookmarks();
}

function displayList() {
    addedSiteContainer.innerHTML = "";
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    bookmarks.forEach((bookmark, index) => {
        let li = document.createElement("li");
        li.textContent = `${bookmark.name}, ${bookmark.url}`;

        let controls = document.createElement("div");
        controls.classList.add("site-list-controls");

        let uparrow = document.createElement("i");
        uparrow.classList.add("fas", "fa-angle-up");
        let downarrow = document.createElement("i");
        downarrow.classList.add("fas", "fa-angle-down");
        let remove = document.createElement("i");
        remove.classList.add("fas", "fa-trash");
        controls.append(uparrow, downarrow, remove);

        li.append(controls);


        remove.addEventListener("click", () => {
            pendingDelete = { type: "bookmark", index: null, button: "Delete" };
            deleteButton.textContent = pendingDelete.button;
            modal.show();
            deleteMessage.textContent = `Are you sure you want to delete "${bookmark.name}"?`;
        });

        uparrow.addEventListener("click", (e) => {
            e.stopPropagation();
            if (index > 0) {
                [bookmarks[index - 1], bookmarks[index]] = [bookmarks[index], bookmarks[index - 1]];
                localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
                displayList();
                updateBookmarks();
            }
        });

        downarrow.addEventListener("click", (e) => {
            e.stopPropagation();
            if (index < bookmarks.length - 1) {
                [bookmarks[index], bookmarks[index + 1]] = [bookmarks[index + 1], bookmarks[index]];
                localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
                updateBookmarks();
            }
        })



        addedSiteContainer.appendChild(li);
    });
}




addSite.addEventListener('click', (e) => {
    e.preventDefault();

    if ((siteName.value === '') || (siteAddress.value === '')) {
        alert("Error: Empty fields.")
    }
    else {
        createBookmark(siteName.value, siteAddress.value);
        siteName.value = '';
        siteAddress.value = '';
    }
});


function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
    document.getElementById(screenId).style.display = "block";
}

const themeNav = document.getElementById("theme-link");
const siteNav = document.getElementById("site-list-link");
const pomoNav = document.getElementById("pomodoro-link");

themeNav.addEventListener("click", () => {
    showScreen("customization-screen");
    activeLink(themeNav);
});

siteNav.addEventListener("click", () => {
    showScreen("site-list-screen");
    activeLink(siteNav);
});

pomoNav.addEventListener("click", () => {
    showScreen("pomodoro-screen");
    activeLink(pomoNav);
});

function activeLink(navItem) {
    document.querySelectorAll(".nav-link").forEach(s => s.classList.remove("active"));
    navItem.classList.add("active");
}

// show customization first by default
showScreen("customization-screen");


// deleting settings
const deleteTheme = document.getElementById("reset-theme");


function deleteThemeSettings() {
    localStorage.removeItem('themeSettings');
    window.location.reload();
}

deleteTheme.addEventListener("click", () => {
    pendingDelete = { type: "theme", index: null, button: "Reset" };
    deleteButton.textContent = pendingDelete.button;
    modal.show();
    deleteMessage.textContent = `Reset current theme colors back to default?`;
});
