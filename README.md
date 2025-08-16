# Book Management REST API

A Node.js and Express.js-based REST API to manage a list of books stored in a JSON file.  
This project supports CRUD operations (Create, Read, Update, Delete) and uses async/await for non-blocking file handling.

## Features
- Create, read, update, and delete books
- Data persistence in `data/books.json`
- Event logging when books are added, updated, or deleted
- Fully asynchronous file operations

## Folder Structure
book-api/
├── data/books.json
├── services/bookService.js
├── services/logger.js
├── server.js
├── package.json
├── package-lock.json
└── README.md

## Setup Instructions
1. Clone or download this project.
2. Open terminal in the project folder.
3. Install dependencies:
   npm install
4. Start the server:
   npm start
5. Server will run at:
   http://localhost:3000

## API Endpoints

### GET /books
Fetch all books.  
Example Response:
[
  { "id": 1, "title": "Book One", "author": "Author One" }
]

### GET /books/:id
Fetch a single book by ID.  
Example Response:
{ "id": 1, "title": "Book One", "author": "Author One" }

### POST /books
Add a new book.  
Example Request Body:
{ "title": "New Book", "author": "New Author" }

### PUT /books/:id
Update a book by ID.  
Example Request Body:
{ "title": "Updated Title", "author": "Updated Author" }

### DELETE /books/:id
Delete a book by ID.

## Testing
Use Postman or curl to test the API:

1. GET /books – returns all books.  
2. GET /books/:id – returns a single book by ID.  
3. POST /books – adds a new book.  
4. PUT /books/:id – updates an existing book.  
5. DELETE /books/:id – deletes a book.

## License
This project is for educational purposes only.