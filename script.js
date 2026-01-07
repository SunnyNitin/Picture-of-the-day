const API_KEY = "YOUR_NASA_API_KEY";
const API_URL = "https://api.nasa.gov/planetary/apod";

const imageContainer = document.getElementById("current-image-container");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchHistoryList = document.getElementById("search-history");

/* -------------------------------
   Get Current Image on Page Load
-------------------------------- */
async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    try {
        const response = await fetch(
            `${API_URL}?api_key=${API_KEY}&date=${currentDate}`
        );
        const data = await response.json();
        displayImage(data);
    } catch (error) {
        imageContainer.innerHTML = "<p>Failed to load image.</p>";
    }
}

/* -------------------------------
   Get Image for Selected Date
-------------------------------- */
async function getImageOfTheDay(date) {
    try {
        const response = await fetch(
            `${API_URL}?api_key=${API_KEY}&date=${date}`
        );
        const data = await response.json();
        displayImage(data);
        saveSearch(date);
        addSearchToHistory();
    } catch (error) {
        imageContainer.innerHTML = "<p>Error fetching data.</p>";
    }
}

/* -------------------------------
   Display Image in UI
-------------------------------- */
function displayImage(data) {
    imageContainer.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.date}</p>
        ${
            data.media_type === "image"
                ? `<img src="${data.url}" alt="${data.title}" />`
                : `<iframe src="${data.url}" frameborder="0"></iframe>`
        }
        <p>${data.explanation}</p>
    `;
}

/* -------------------------------
   Save Search to Local Storage
-------------------------------- */
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}

/* -------------------------------
   Add Search History to UI
-------------------------------- */
function addSearchToHistory() {
    const searches = JSON.parse(localStorage.getItem("searches")) || [];
    searchHistoryList.innerHTML = "";

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        li.addEventListener("click", () => {
            getImageOfTheDay(date);
        });
        searchHistoryList.appendChild(li);
    });
}

/* -------------------------------
   Event Listeners
-------------------------------- */
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedDate = searchInput.value;
    if (selectedDate) {
        getImageOfTheDay(selectedDate);
    }
});

/* -------------------------------
   Initial Load
-------------------------------- */
getCurrentImageOfTheDay();
addSearchToHistory();
