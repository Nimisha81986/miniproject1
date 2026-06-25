function toggleDevice(button) {
    if (button.innerText === "ON") {
        button.innerText = "OFF";
        button.classList.add("off");
    } else {
        button.innerText = "ON";
        button.classList.remove("off");
    }
}

function toggleLock(button) {
    if (button.innerText === "LOCKED") {
        button.innerText = "UNLOCKED";
        button.classList.add("off");
    } else {
        button.innerText = "LOCKED";
        button.classList.remove("off");
    }
}

// Simulated Sensor Data

setInterval(() => {
    document.getElementById("temp").innerText =
        Math.floor(Math.random() * 6 + 22) + "°C";

    document.getElementById("humidity").innerText =
        Math.floor(Math.random() * 20 + 45) + "%";
}, 3000);