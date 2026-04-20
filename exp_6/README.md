# Experiment 6 - CRUD Routes with Express Middleware

## Aim
Create routes for CRUD operations (Create, Read, Update, Delete) on a mock dataset and use middleware for request handling and validation.

## Features
- In-memory mock dataset (`products` array)
- CRUD routes:
  - `GET /products`
  - `GET /products/:id`
  - `POST /products`
  - `PUT /products/:id`
  - `DELETE /products/:id`
- Middleware:
  - JSON parser (`express.json()`)
  - Request logger
  - Validation middleware for create/update
  - 404 and error handling middleware

## Run
```bash
npm install
npm start
```

## Sample JSON Body
```json
{
  "name": "Pencil",
  "quantity": 10
}
```
