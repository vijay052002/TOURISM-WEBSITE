function goBooking() {
    window.location.href = "booking.html";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("loggedIn", "true");
        alert("Login Successful ✅");
        window.location.href = "index.html";
    } else {
        alert("Invalid Login ❌");
    }
}

function bookTrip() {
    if (localStorage.getItem("loggedIn") === "true") {
        alert("Booking Confirmed 🎉");
    } else {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

function sendMessage() {
    alert("Message sent successfully ✅");
}