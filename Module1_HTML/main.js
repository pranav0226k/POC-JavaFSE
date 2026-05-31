
// Welcome Message
console.log("Welcome to the Community Portal");

// Page Load Alert
window.onload = function () {
    alert("Page Fully Loaded");
    let saved = localStorage.getItem("preferredEvent");
    if(saved) {
        document.getElementById("eventType").value = saved;
    }

};

// Phone Validation
function validatePhone() {
    let phone = document.getElementById("phone").value;
    if(phone.length < 10) {
        alert("Invalid phone number");
    }
}

// Show Event Fee
function showFee() {
    let fee = document.getElementById("eventType").value;
    document.getElementById("fee").innerHTML = "Event Fee: ₹" + fee;
}

// Button Click
function submitMessage() {
    alert("Registration button clicked");
}

// Form Submission
function showConfirmation(event) {
    event.preventDefault();
    document.getElementById("outputMessage").innerHTML =
        "Registration Successful";
}

// Double Click Image
function enlargeImage(img) {
    img.style.width = "300px";
}

// Character Counter
function countCharacters() {
    let text = document.getElementById("feedbackText").value;
    document.getElementById("count").innerHTML = text.length;
}

// Video Ready
function videoReady() {
    document.getElementById("videoMessage").innerHTML =
        "Video ready to play";
}
// Save Preferences
function savePreference() {
    let type = document.getElementById("eventType").value;
    localStorage.setItem("preferredEvent", type);
}

// Clear Storage
function clearPreferences() {
    localStorage.clear();
    sessionStorage.clear();
    alert("Preferences Cleared");
}

// Geolocation
function findLocation() {
    navigator.geolocation.getCurrentPosition(
        success,
        error,
        {
            enableHighAccuracy: true,
            timeout: 5000
        }
    );
}

// Location Success
function success(position) {
    document.getElementById("locationResult").innerHTML =
        "Latitude: " +
        position.coords.latitude +
        "<br>Longitude: " +
        position.coords.longitude;
}

// Location Error
function error() {
    alert("Unable to get location");
}

// Warning Before Leaving
function warningMessage() {
    return "Your form data may be lost";
}

// Event Data
const eventName = "Music Festival";
const eventDate = "10 June 2026";
let seats = 50;
console.log(
    `${eventName} on ${eventDate}`
);
seats--;

// Event Array
const events = [
    {
        name: "Music Festival",
        category: "Music",
        seats: 10
    },
    {
        name: "Sports Meet",
        category: "Sports",
        seats: 0
    }
];

// Display Valid Events
events.forEach(event => {
    if(event.seats > 0) {
        console.log(event.name);
    }
});

// Try Catch Example
function registerUser(eventName) {
    try {
        if(!eventName) {
           throw "Invalid Event";
        }
        console.log(
            "Registered for",
            eventName
        );
    }
    catch(error) {
        console.log(error);
    }
}

// Add Event
function addEvent(name, category) {
    events.push({
        name,
        category
    });
}

// Filter Events
function filterEventsByCategory(category) {
    return events.filter(event =>
        event.category === category
    );
}

// Closure
function registrationTracker() {
    let total = 0;
    return function () {
        total++;
        return total;
    };
}
const countRegistration =
    registrationTracker();

// Object Class
class Event {
    constructor(name, seats) {
        this.name = name;
        this.seats = seats;
    }
}

// Prototype Method
Event.prototype.checkAvailability =
    function () {
        return this.seats > 0;
    };
const workshop =
    new Event("Workshop", 20);
console.log(
    Object.entries(workshop)
);

// Push
events.push({
    name: "Baking Workshop",
    category: "Workshop"
});

// Filter
const musicEvents =
    events.filter(event =>
        event.category === "Music"
);

// Map
const cards =
    events.map(event =>
        `Workshop on ${event.name}`
);
console.log(cards);

// DOM Manipulation
const container = document.querySelector("#events");
const card = document.createElement("div");
card.innerHTML = "<h3>New Community Event</h3>";
container.appendChild(card);

// Keydown Event
document.addEventListener(
    "keydown",
    function(event) {
        console.log(event.key);
    }
);

// Fetch API
fetch(
    "https://jsonplaceholder.typicode.com/posts"
)
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));

// Async Await
async function loadData() {
    try {
        const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );
        const data = await response.json();
        console.log(data);
    }
    catch(error) {
        console.log(error);
    }
}
loadData();

// Default Parameters
function greetUser(name = "Guest") {
    console.log(`Welcome ${name}`);
}

// Destructuring
const [firstEvent] = events;

// Spread Operator
const clonedEvents = [...events];

// Debugging
console.log("Debugging Started");
debugger;

// jQuery Style Explanation
console.log(
    "React and Vue help create reusable UI components"
);
