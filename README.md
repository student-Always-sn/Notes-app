# 📝 Notes App (React)

A simple and responsive Notes Application built using React that allows users to create, view, and delete notes easily.

---

## 🚀 Features

* ➕ Add new notes with title and details
* 🗑 Delete notes instantly
* 📋 View all notes in a clean card layout
* ⚡ Fast and responsive UI
* 💾 (Optional improvement) Can be extended with Local Storage

---

## 🛠 Tech Stack

* React.js (Hooks - useState)
* JavaScript (ES6)
* Tailwind CSS
* Lucide Icons

---

## 📸 UI Overview

* Left side → Add Notes Form
* Right side → Recently Added Notes
* Each note displayed as a styled card with delete option

---

## 📦 Installation & Setup

```bash
git clone https://github.com/student-Always-sn/Notes-app.git
cd Notes-app
npm install
npm start
```

---


## 📁 Project Structure

```
notes-app/
 ├── public/
 ├── src/
 │   ├── App.js
 │   ├── components/   (optional for scaling)
 │   └── index.js
 ├── package.json
 └── README.md
```

---

## 🧠 How It Works

* Uses `useState` to manage notes
* Stores notes in an array of objects `{title, detail}`
* Adds notes using form submission
* Deletes notes using array index

---

