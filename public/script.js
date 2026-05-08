// =========================
// WhatsApp Booking
// =========================

function bookWhatsApp(){

let name = document.getElementById("name").value;

let checkin = document.getElementById("checkin").value;

let checkout = document.getElementById("checkout").value;

let room = document.getElementById("room").value;

/* Validation */

if(!name || !checkin || !checkout || !room){

alert("Please fill all details");

return;

}

/* WhatsApp Message */

let msg =
`Booking Request:

Name: ${name}

Room: ${room}

Check-in: ${checkin}

Check-out: ${checkout}`;

/* Open WhatsApp */

window.open(
`https://wa.me/919116354208?text=${encodeURIComponent(msg)}`
);

}

// =========================
// Animated Counter
// =========================

let guests = 0;
let rooms = 0;
let support = 0;

let counter = setInterval(() => {

/* Guests Counter */

if(guests < 500){

guests += 10;

document.getElementById("guests").innerText = guests + "+";

}

/* Rooms Counter */

if(rooms < 50){

rooms += 1;

document.getElementById("rooms-count").innerText = rooms + "+";

}

/* Support Counter */

if(support < 24){

support += 1;

document.getElementById("support").innerText = support + "/7";

}

/* Stop Counter */

if(guests >= 500 && rooms >= 50 && support >= 24){

clearInterval(counter);

}

}, 50);

// =========================
// Loader
// =========================

window.addEventListener("load", function(){

let loader = document.getElementById("loader");

if(loader){

loader.style.display = "none";

}

});

// =========================
// Save Booking To Database
// =========================

async function saveBooking(){

let name = document.getElementById("name").value;

let checkin = document.getElementById("checkin").value;

let checkout = document.getElementById("checkout").value;

let room = document.getElementById("room").value;

/* Validation */

if(!name || !checkin || !checkout || !room){

alert("Please fill all details");

return;

}

try{

const response = await fetch("/book", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({

name,
room,
checkin,
checkout

})

});

const data = await response.json();

/* Success */

if(data.success){

alert("Booking Successful ✅");

/* Clear Form */

document.getElementById("name").value = "";

document.getElementById("checkin").value = "";

document.getElementById("checkout").value = "";

document.getElementById("room").value = "";

}

/* Failed */

else{

alert("Booking Failed ❌");

}

}

/* Error */

catch(err){

console.log(err);

alert("Server Error ❌");

}

}

// =========================
// Smooth Scroll Active Link
// =========================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

link.addEventListener("click", function(){

navLinks.forEach(item => {
item.style.background = "transparent";
});

this.style.background = "#ff9800";

});

});

// =========================
// Auto Year Update
// =========================

const footer = document.querySelector("footer p");

if(footer){

footer.innerHTML =
`© ${new Date().getFullYear()} Hotel Highway Crown | All Rights Reserved`;

}