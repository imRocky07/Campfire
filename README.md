# 🔥 CAMPFIRE 2.0

## Dual Hub Anime & Gaming Community Platform

CAMPFIRE is a full-stack community platform that combines **anime discovery, gaming exploration, social interaction, and personal media tracking** into a single web application. The platform allows users to switch seamlessly between Anime Hub and Gaming Hub while managing watchlists, game libraries, discussions, friends, and personalized profiles.

---

## Features

* 🎌 **Dual Hub System** — Anime Hub & Gaming Hub
* 🎴 **Hourly Tinder-Style Swipe Deck** for discovering new content
* ⭐ **Watchlist & Game Library** with 1–5 star ratings
* 👥 **Mutual Friends Network** with live activity indicators
* 💬 **Threaded Community Discussion Boards**
* 🖼️ **Profile Customization** with avatar and image cropper
* 📊 **Personal Analytics Dashboard**
* 🔐 **JWT Authentication** with secure password hashing & Chrome autofill support
* ✨ **Interactive Login Fireflies** — hover-reactive glowing particles on the login screen
* 🔴 **Unread Notification Dots** on Profile Avatar and Help & Feedback until clicked
* 🛡️ **Production Security & Privacy** — Helmet headers, auth rate limiting, strict CORS, and NoSQL injection sanitization
* ⚡ **High-Concurrency Ready** — MongoDB connection pooling (500+ users), proxy-aware rate limiting, and `/api/health` endpoint
* 📚 **FAQ & Help Support** module
* ⚙️ **Admin Panel** for moderation and content management

---

## Tech Stack

| Layer          | Technology                      |
| -------------- | ------------------------------- |
| Frontend       | HTML5, CSS3, Vanilla JavaScript |
| Backend        | Node.js, Express.js             |
| Database       | MongoDB + Mongoose              |
| Authentication | JWT, bcrypt                     |
| Security       | Helmet, Express Rate Limit      |
| APIs           | RAWG API, Anime API (Jikan)     |

---

## Project Structure

```text
campfire-2.0/
│
├── public/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   └── index.js
│
├── .env
├── package.json
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/campfire-2.0.git
cd campfire-2.0
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
JWT_EXPIRY=30d
CLIENT_URL=http://localhost:3000
RAWG_API_KEY=your_rawg_key
```

### 4. Start the server

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

---

## Core Modules

* **Authentication** – Login & Registration
* **Anime Hub** – Browse 300+ anime titles
* **Gaming Hub** – Explore 300+ games
* **Swipe Deck** – Hourly personalized recommendations
* **Watchlist & Library** – Track progress and ratings
* **Community** – Forums, comments & discussions
* **Friends** – Requests and live presence
* **Profile** – Avatar, banner & preferences
* **Analytics** – User statistics dashboard

---

## Future Improvements

* Real-time chat using Socket.IO
* AI-based recommendation engine
* Mobile PWA support
* Achievement & badge system
* Voice discussion rooms

---

## Author

**Pranav Bhandgar**

Bachelor of Technology – Computer Science & Engineering

Parul Institute of Technology, Parul University

---

## License


This project is developed for educational and academic purposes as a major project. Feel free to use it for learning and research.


---

## Images

**Anime Main Page:**
<img width="1633" height="949" alt="Screenshot 2026-09-09 192314" src="https://github.com/user-attachments/assets/5832f2ef-f1c2-4ece-b402-23166326e73c" />


**Gaming Main Page:**
<img width="1612" height="951" alt="Screenshot 2026-09-09 192341" src="https://github.com/user-attachments/assets/98cff5c4-c469-4564-b59a-5589b2077cc4" />

**Global chat:**
<img width="1919" height="949" alt="Screenshot 2026-09-09 192847" src="https://github.com/user-attachments/assets/32a54264-58d0-4889-8aec-ed8c36e9fff0" />

**Watchlist:**
<img width="1572" height="951" alt="Screenshot 2026-09-09 192734" src="https://github.com/user-attachments/assets/daccd29a-f50c-40a6-ab48-1bcd41722c10" />

**Anime sugestion:**
<img width="1592" height="948" alt="Screenshot 2026-09-09 192421" src="https://github.com/user-attachments/assets/f5857c40-09ab-4e5d-9255-07a3a5817e13" />

**Analytics and Dashboard:**
<img width="1415" height="941" alt="Screenshot 2026-09-09 193051" src="https://github.com/user-attachments/assets/c910dd95-488a-4fab-a45e-44f59db265e3" />
