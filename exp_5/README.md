# Experiment 5 - Basic Node.js Server with Express

## Aim
Set up a basic Node.js server and create simple HTTP endpoints to handle requests and responses.

## Exercises Covered
- Setting up a Node.js project
- Creating routes with Express
- Handling HTTP requests and responses
- Middleware and error handling

## Theory

### 1) Introduction to Express
Express is a lightweight and popular Node.js web framework. It helps developers build web servers and APIs quickly using simple route and middleware patterns.

### 2) Benefits of Creating Routes with Express
- Easy to define endpoints like `GET /users` and `POST /users`
- Clean and readable structure
- Supports route parameters, query parameters, and JSON responses
- Helps scale from small APIs to larger applications

### 3) Middleware and HTTP Request/Response Handling
Middleware runs between request and response.

Common middleware uses:
- Parse JSON request bodies (`express.json()`)
- Logging incoming requests
- Validation and authentication
- Centralized error handling

Basic request-response flow:
1. Client sends HTTP request
2. Middleware runs in order
3. Matching route handler processes data and sends response
4. If error occurs, error middleware handles it

### 4) Postman API Development Tool
Postman is used to test APIs without writing frontend code.
- Send `GET`, `POST`, `PUT`, `DELETE` requests
- Add headers, body, and parameters
- View status codes and JSON responses
- Useful for debugging and documenting API behavior

## Expected Outcome Checklist
- `npm start` initializes server
- Server listens on port `5000`
- Multiple routes (`GET`, `POST`) are available
- Data is extracted from request and returned in response
- Middleware is used for parsing, logging, and error handling
- Invalid routes and errors are handled gracefully

## Run
```bash
npm install
npm start
```

## Test Routes
- `GET /`
- `GET /hello?name=Kushagra`
- `POST /echo` with JSON body
- `GET /error` to test error handling
- Invalid route like `GET /abc` for 404
