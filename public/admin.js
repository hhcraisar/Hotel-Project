// =========================
// Logout Function
// =========================

function logout(){

/* Remove Login Status */

localStorage.removeItem("isLoggedIn");

/* Success Message */

alert("Logged out successfully");

/* Redirect To Login Page */

window.location.href = "login.html";

}

// =========================
// Load Bookings From Server
// =========================

async function loadBookings(){

try{

const response = await fetch("/bookings");

const data = await response.json();

const table = document.getElementById("booking-data");

/* Clear Old Data */

table.innerHTML = "";

/* Add Booking Rows */

data.forEach((booking) => {

table.innerHTML += `

<tr>

<td>${booking.name}</td>

<td>${booking.room}</td>

<td>${booking.checkin}</td>

<td>${booking.checkout}</td>

</tr>

`;

});

}

catch(err){

console.log(err);

}

}

/* Auto Load Data */

loadBookings();