# Experiment 7 - Book Store CRUD API with MongoDB

## Aim
Connect a Node.js Book Store application to MongoDB and implement CRUD operations using API endpoints and the official MongoDB Node.js driver.

## Completed Tasks
- Set up Node.js project and dependencies
- Connected to MongoDB Local and Atlas
- Built CRUD API endpoints using Express
- Used MongoDB driver for database operations

## Dependencies
- `express`
- `mongodb`

## Configuration (No .env)
Edit values inside `index.js` in the `CONFIG` object:
- `port`
- `dbName`
- `localUri`
- `atlasUri`

## Run
```bash
npm install
npm run local
npm run atlas
```

## API Endpoints
- `GET /` - Health message
- `GET /books` - Read all books
- `GET /books/:id` - Read one book
- `POST /books` - Create book
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

## Sample Request Body
```json
{
  "title": "Node.js Basics",
  "author": "Sample Author",
  "price": 299
}
```
