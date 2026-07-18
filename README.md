# User API — Machine Test

This project is a small Node.js + Express + MongoDB API for managing users. It includes user registration, status update, distance calculation, and user listing by day.

## Setup

```bash
npm install
cp .env.example .env
# update .env with MONGO_URI and JWT_SECRET
npm run dev
```

Make sure MongoDB is running and reachable through `MONGO_URI`.

You can also import the Postman collection from `postman_collection.json` and run the requests in order. The first request saves the token automatically, so the next requests can use it right away.

## API Endpoints

| #   | Method | Path                                   | Auth         |
| --- | ------ | -------------------------------------- | ------------ |
| 1   | POST   | `/api/users`                           | Public       |
| 2   | PATCH  | `/api/users/toggle-status`             | Bearer token |
| 3   | POST   | `/api/users/distance`                  | Bearer token |
| 4   | GET    | `/api/users/listing?week_number=0,2,3` | Bearer token |

### 1. Create User

Send `name`, `email`, `password`, `address`, `latitude`, and `longitude` in the request body. The API validates the input, prevents duplicate emails, hashes the password, and returns a JWT token with the created user.

### 2. Toggle User Status

This endpoint uses a valid token in the `Authorization` header and flips the status of all users in one database operation.

### 3. Get Distance

Send `destination_latitude` and `destination_longitude` in the request body. The API uses the logged-in user’s saved location and returns the distance from the given destination.

### 4. List Users by Day

Use the `week_number` query parameter to get users grouped by the selected days. For example, `week_number=0,2,3` returns users for Sunday, Tuesday, and Wednesday.

## Project Structure

```bash
config/db.js
models/User.js
middleware/authMiddleware.js
middleware/validators.js
controllers/userController.js
routes/userRoutes.js
utils/generateToken.js
utils/asyncHandler.js
server.js
```
