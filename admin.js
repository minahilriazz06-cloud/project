const API_URL = "http://localhost:3000";

// Dashboard
async function loadDashboard() {

    const places =
    await fetch(`${API_URL}/places`)
    .then(res => res.json());

    const restaurants =
    await fetch(`${API_URL}/restaurants`)
    .then(res => res.json());

    const messages =
    await fetch(`${API_URL}/messages`)
    .then(res => res.json());

    document.getElementById("places-count").textContent =
    places.length;

    document.getElementById("restaurants-count").textContent =
    restaurants.length;

    document.getElementById("messages-count").textContent =
    messages.length;
}

// Load Places
async function loadPlaces() {

    const response = await fetch(`${API_URL}/places`);
    const places = await response.json();

    const container = document.getElementById("places-list");

    container.innerHTML = "";

    places.forEach(place => {

        container.innerHTML += `
        <div class="item-card">

            <h3>${place.name}</h3>
            <p>${place.location}</p>

            <button onclick="editPlace('${place.id}')">
                Edit
            </button>

            <button onclick="deletePlace('${place.id}')">
                Delete
            </button>

        </div>
        `;
    });
}

// Load Restaurants
async function loadRestaurants() {

    const response =
    await fetch(`${API_URL}/restaurants`);

    const restaurants =
    await response.json();

    const container =
    document.getElementById("restaurants-list");

    container.innerHTML = "";

    restaurants.forEach(item => {

        container.innerHTML += `
        <div class="item-card">

            <h3>${item.name}</h3>

            <p>${item.location}</p>

            <button onclick="editRestaurant('${item.id}')">
Edit
</button>

<button onclick="deleteRestaurant('${item.id}')">
Delete
</button>
        </div>
        `;
    });
}

// Load Messages
async function loadMessages() {

    const response =
    await fetch(`${API_URL}/messages`);

    const messages =
    await response.json();

    const container =
    document.getElementById("messages-list");

    container.innerHTML = "";

    messages.forEach(msg => {

        container.innerHTML += `
        <div class="message-card">

            <h3>${msg.name}</h3>

            <p>Email: ${msg.email}</p>

            <p>Country: ${msg.country}</p>

            <p>Gender: ${msg.gender}</p>

            <p>${msg.message}</p>

        </div>
        `;
    });
}

// Add Place
document.getElementById("place-form")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const newPlace = {
        name: document.getElementById("place-name").value,
        location: document.getElementById("place-location").value,
        image: document.getElementById("place-image").value,
        description: document.getElementById("place-description").value
    };

    // validation (IMPORTANT MARKS)
    if (
        newPlace.name.length < 3 ||
        newPlace.location.length < 3
    ) {
        alert("❌ Please fill all fields properly");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/places`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPlace)
        });

        if (!response.ok) {
            throw new Error("Failed to add place");
        }

        this.reset();

        loadPlaces();
        loadDashboard();

    } catch (error) {
        alert("❌ Error adding place");
    }
});

// Add Restaurant
document.getElementById("restaurant-form")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const newRestaurant = {
        name: document.getElementById("restaurant-name").value,
        location: document.getElementById("restaurant-location").value,
        image: document.getElementById("restaurant-image").value,
        description: document.getElementById("restaurant-description").value
    };

    if (
        newRestaurant.name.length < 3 ||
        newRestaurant.location.length < 3
    ) {
        alert("❌ Please fill all fields properly");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/restaurants`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newRestaurant)
        });

        if (!response.ok) {
            throw new Error();
        }

        this.reset();

        loadRestaurants();
        loadDashboard();

    } catch (error) {
        alert("❌ Error adding restaurant");
    }
});

// delete place
async function deletePlace(id){

    const confirmDelete = confirm("Are you sure you want to delete this place?");

    if(!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/places/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        loadPlaces();
        loadDashboard();

    } catch (error) {
        alert("❌ Failed to delete place");
    }
}

// Edit Place
async function editPlace(id){

    const name =
    prompt("Enter New Place Name");
    const location = 
    prompt("Enter New Location");
    const image =
     prompt("Enter New Image URL");
    const description =
     prompt("Enter New Description");

    if(!name) return;

    await fetch(`${API_URL}/places/${id}`,{

        method:"PATCH",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            location,
            image,
            description
        })
    });

    loadPlaces();
}

// Delete Restaurant
async function deleteRestaurant(id){

    const confirmDelete = confirm("Are you sure you want to delete this restaurant?");

    if(!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/restaurants/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        loadRestaurants();
        loadDashboard();

    } catch (error) {
        alert("❌ Failed to delete restaurant");
    }
}

// Edit Restaurant
async function editRestaurant(id){

    const name =
    prompt("Enter New Restaurant Name");
    const location = 
    prompt("Enter New Location");
    const image =
     prompt("Enter New Image URL");
    const description =
     prompt("Enter New Description");

    if(!name) return;

    await fetch(`${API_URL}/restaurants/${id}`,{

        method:"PATCH",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            location,
            image,
            description

        })
    });

    loadRestaurants();
}

// Run
loadDashboard();
loadPlaces();
loadRestaurants();
loadMessages();
