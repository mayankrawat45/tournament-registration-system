# Database Schema

The application uses **MongoDB** with **Mongoose** and consists of four collections.

---

## Players Collection

| Field | Type | Constraints |
|-------|------|-------------|
| _id | ObjectId | Primary Key |
| name | String | Required |
| email | String | Required, Unique |
| country | String | Required |
| createdAt | Date | Auto-generated |
| updatedAt | Date | Auto-generated |

---

## Tournaments Collection

| Field | Type | Constraints |
|-------|------|-------------|
| _id | ObjectId | Primary Key |
| name | String | Required |
| maxPlayers | Number | Required, Minimum 1 |
| createdAt | Date | Auto-generated |
| updatedAt | Date | Auto-generated |

---

## Registrations Collection

| Field | Type | Constraints |
|-------|------|-------------|
| _id | ObjectId | Primary Key |
| tournamentId | ObjectId | Reference to Tournament |
| playerId | ObjectId | Reference to Player |
| createdAt | Date | Auto-generated |
| updatedAt | Date | Auto-generated |

**Indexes**

- Unique Compound Index

```
(tournamentId, playerId)
```

This prevents a player from registering multiple times for the same tournament.

---

## Scores Collection

| Field | Type | Constraints |
|-------|------|-------------|
| _id | ObjectId | Primary Key |
| tournamentId | ObjectId | Reference to Tournament |
| playerId | ObjectId | Reference to Player |
| score | Number | Required, Minimum 0 |
| createdAt | Date | Auto-generated |
| updatedAt | Date | Auto-generated |

**Indexes**

- Unique Compound Index

```
(tournamentId, playerId)
```

This ensures each player has only one score per tournament. Re-submitting a score updates the existing record.

---

# Collection Relationships

```
Player
   │
   │
   ├──────────────┐
   │              │
   │              ▼
Registration  ─────────► Tournament
   │
   │
   ▼
 Score
```

- One **Player** can register for multiple **Tournaments**.
- One **Tournament** can have multiple **Players**.
- Each **Registration** links one player to one tournament.
- Each **Score** belongs to one player in one tournament.
- A player can have only one score per tournament.