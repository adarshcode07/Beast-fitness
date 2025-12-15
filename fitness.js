// ---------- LOAD FROM LOCAL STORAGE FIRST ----------
let totalWorkouts = localStorage.getItem("totalWorkouts")
    ? parseInt(localStorage.getItem("totalWorkouts"))
    : 0;

let workouts = localStorage.getItem("workouts")
    ? JSON.parse(localStorage.getItem("workouts"))
    : [];

// ---------- SELECT ELEMENTS ----------
const valueSpan = document.querySelector(".value");
const logBtn = document.querySelector(".workoutBtn");
const weekdayBtns = document.querySelectorAll(".weekday-btn");
const dayInfo = document.querySelector(".day-info");
const workoutDetailsDiv = document.querySelector(".workout-details");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// ---------- INITIAL UI SETUP ----------
valueSpan.textContent = totalWorkouts;

function showSavedWorkouts() {
    workoutDetailsDiv.innerHTML = "";
    workouts.forEach(item => {
        const p = document.createElement("p");
        p.textContent = `${item.day}: ${item.detail}`;
        workoutDetailsDiv.appendChild(p);
    });
}

showSavedWorkouts();

// ---------- COUNTER FUNCTIONS ----------
function updateCounter() {
    valueSpan.textContent = totalWorkouts;
}

function increase() {
    totalWorkouts++;
    updateCounter();
    localStorage.setItem("totalWorkouts", totalWorkouts);
}

// ---------- ADD WORKOUT ----------
function addWorkout(day) {
    const text = prompt(`Enter workout details for ${day}`);

    if (!text || text.trim() === "") return;

    workouts.push({ day: day, detail: text });

    localStorage.setItem("workouts", JSON.stringify(workouts));

    showSavedWorkouts();
}

// ---------- LOG WORKOUT BUTTON ----------
function handleLogWorkout() {
    const activeDayBtn = document.querySelector(".weekday-btn.active");

    if (!activeDayBtn) {
        alert("Please select a day first 🙂");
        return;
    }

    const day = activeDayBtn.dataset.day;

    increase();
    addWorkout(day);
}

if (logBtn) {
    logBtn.addEventListener("click", handleLogWorkout);
}

// ---------- WEEKDAY BUTTONS ----------
weekdayBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        weekdayBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const day = btn.dataset.day;
        dayInfo.textContent = `Selected day: ${day}`;
    });
});

// ---------- NAVBAR MENU (MOBILE) ----------
if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        menuBtn.classList.toggle("open");
    });
}
