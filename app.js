// API URL
const API_URL = "http://localhost:3000";

// Load Places
async function loadPlaces() {
    const container = document.getElementById("places-container");

    container.innerHTML = "Loading...";

    try {
        const response = await fetch(`${API_URL}/places`);

        if (!response.ok) {
            throw new Error("Failed to fetch places");
        }

        const places = await response.json();

        container.innerHTML = "";

        const searchText =
document.getElementById("search-place").value.toLowerCase();

const filteredPlaces = places.filter(place =>
    place.name.toLowerCase().includes(searchText)
);

      filteredPlaces.forEach(place => {
            container.innerHTML += `
                <div class="place-card">
                    <img src="${place.image}" alt="${place.name}">
                    <h3>${place.name}</h3>
                    <div class="location">${place.location}</div>
                    <p>${place.description}</p>
                </div>
            `;
        });

    } catch (error) {
        container.innerHTML = "❌ Error loading places";
    }
}

// Load Restaurants
async function loadRestaurants() {
    const container = document.getElementById("restaurants-container");

    container.innerHTML = "Loading...";

    try {
        const response = await fetch(`${API_URL}/restaurants`);

        if (!response.ok) {
            throw new Error("Failed to fetch restaurants");
        }

        const restaurants = await response.json();

        container.innerHTML = "";
        const searchText =
document.getElementById("search-restaurant").value.toLowerCase();

const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchText)
);

        filteredRestaurants.forEach(restaurant => {
            container.innerHTML += `
                <div class="food-card">
                    <img src="${restaurant.image}" alt="${restaurant.name}">
                    <h3>${restaurant.name}</h3>
                    <div class="location">${restaurant.location}</div>
                    <p>${restaurant.description}</p>
                </div>
            `;
        });

    } catch (error) {
        container.innerHTML = "❌ Error loading restaurants";
    }
}

// Contact Form
const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const country = document.querySelector("select").value;
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const message = form.querySelector("textarea").value;
// VALIDATION 

if (name.length < 3) {
    document.getElementById("msg").innerText =
    "❌ Name must be at least 3 characters";
    return;
}

if (!email.includes("@")) {
    document.getElementById("msg").innerText =
    "❌ Enter a valid email";
    return;
}

if (message.length < 10) {
    document.getElementById("msg").innerText =
    "❌ Message must be at least 10 characters";
    return;
}

        const newMessage = {
            name,
            email,
            country,
            gender,
            message
        };

        try {

    const response = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newMessage)
    });

    if (!response.ok) {
        throw new Error();
    }

    document.getElementById("msg").innerText =
    "✅ Message Sent Successfully!";

    form.reset();

} catch (error) {

    document.getElementById("msg").innerText =
    "❌ Failed to send message";

}
    });
}

// Run Functions
loadPlaces();
loadRestaurants();
document.getElementById("search-place")
.addEventListener("input", loadPlaces);

document.getElementById("search-restaurant")
.addEventListener("input", loadRestaurants);