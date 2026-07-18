# Tournament Registration & Leaderboard System

A RESTful backend application built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** that allows players to register, join tournaments, submit scores, and view tournament leaderboards.

---

## Features

- Create Players
- Create Tournaments
- Register Players in Tournaments
- Submit and Update Player Scores
- View Tournament Leaderboard
- View Individual Player Rank
- Input Validation
- Error Handling
- MongoDB Integration using Mongoose

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

---

## Project Structure

```text
tournament-registration-leaderboard-system
│
├── src
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── player.controller.js
│   │   └── tournament.controller.js
│   │
│   ├── models
│   │   ├── Player.js
│   │   ├── Tournament.js
│   │   ├── Registration.js
│   │   └── Score.js
│   │
│   ├── routes
│   │   ├── player.routes.js
│   │   └── tournament.routes.js
│   │
│   └── app.js
│
├── server.js
├── package.json
├── .env.example
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/mayankrawat45/tournament-registration-system.git
```

### 2. Navigate to the project

```bash
cd tournament-registration-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# API Endpoints

## Player APIs

### Create Player

**POST** `/players`

### Request Body

```json
{
  "name": "Mayank Singh",
  "email": "mayank@example.com",
  "country": "India"
}
```

---

## Tournament APIs

### Create Tournament

**POST** `/tournaments`

### Request Body

```json
{
  "name": "Node.js Championship",
  "maxPlayers": 10
}
```

---

### Register Player

**POST** `/tournaments/:id/register`

### Request Body

```json
{
  "playerId": "PLAYER_ID"
}
```

---

### Submit Score

**POST** `/tournaments/:id/score`

### Request Body

```json
{
  "playerId": "PLAYER_ID",
  "score": 95
}
```

---

### Get Leaderboard

**GET** `/tournaments/:id/leaderboard`

---

### Get Player Rank

**GET** `/tournaments/:id/player/:playerId`

---

## Validation

The application validates:

- Required fields
- Unique player email
- Valid MongoDB ObjectIds
- Tournament existence
- Player existence
- Tournament capacity
- Duplicate registration
- Registered player before score submission
- Non-negative score values

---

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Resource Created |
| 400 | Bad Request |
| 404 | Resource Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

---

## Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## Author

**Mayank Singh Rawat**

GitHub: https://github.com/mayankrawat45/tournament-registration-system