# Bahawalpur City Guide

## Student Information
Name: MINAHIL RIAZ 
Roll No: F24BDOCS1M01002 
Course: Web Technologies SP26  

---

## 📌 Project Description
Bahawalpur City Guide is a web application built using HTML, CSS, and JavaScript with JSON Server as a mock backend.  

The project allows users to explore famous places and restaurants in Bahawalpur and send contact messages.  
An admin panel is included for full CRUD operations (Create, Read, Update, Delete).

---

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- JSON Server (Mock REST API)
- Fetch API (async/await)

---

## 📂 Project Structure
index.html → User interface
admin.html → Admin panel (CRUD system)
style.css → User panel styling
admin.css → Admin panel styling
app.js → User-side JavaScript
admin.js → Admin panel JavaScript
db.json → JSON Server database
README.md → Project documentation


---

## 🚀 How to Run the Project

### Step 1: Install JSON Server

### Step 2: Run JSON Server

Server will run at:

http://localhost:3000

---

### Step 3: Run Frontend
Open:index.html


or use Live Server extension in VS Code.

---

## ✨ Features

### User Panel (index.html)
- View list of places and restaurants (GET request)
- Search/filter places and restaurants
- Submit contact form (POST request)
- Inline form validation (no alerts)
- Shows loading and error states

---

### Admin Panel (admin.html)
- View all places, restaurants, and messages
- Add new places and restaurants (POST)
- Edit existing entries (PATCH)
- Delete entries (DELETE with confirmation)
- Dashboard showing statistics:
  - Total Places
  - Total Restaurants
  - Total Messages

---

## 🔁 API Endpoints
- /places
- /restaurants
- /messages

---

## 📌 HTTP Methods Used
- GET → Fetch data
- POST → Add new data
- PATCH → Update data
- DELETE → Remove data

---

## ⚠️ Important Notes
- All data is stored in db.json
- No hardcoded arrays used in JavaScript
- All API calls use async/await with try/catch
- response.ok is checked before processing data

---

## 📸 Screenshots
(Add screenshots of:)
- Home page

- Places section
- Restaurants section
- Admin dashboard
- Edit/Delete actions


