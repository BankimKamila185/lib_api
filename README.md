# Library Management API

A RESTful API for managing library books and book issuing system, built with Node.js, Express, and MongoDB Atlas.

## Features

- ✅ Complete CRUD operations for books
- ✅ Book issuing and return system
- ✅ MongoDB Atlas cloud database integration
- ✅ RESTful API design
- ✅ Error handling and validation
- ✅ CORS enabled

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Cloud)
- **ODM:** Mongoose
- **Environment:** dotenv

## Installation

1. Clone the repository:
```bash
git clone https://github.com/BankimKamila185/lib_api.git
cd lib_api
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
PORT=4000
MONGODB_URI=your_mongodb_atlas_connection_string
```

4. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

## API Endpoints

### Books Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books/` | Get all books |
| GET | `/books/:id` | Get book by ID |
| POST | `/books/` | Create new book |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |

### Book Issuing

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/issued-books/` | Get all issued books |
| GET | `/issued-books/:id` | Get issued book by ID |
| POST | `/issued-books/` | Issue a book |
| PUT | `/issued-books/:id/return` | Return a book |

### System

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API documentation |
| GET | `/health` | Health check |

## Usage Examples

### Create a Book
```bash
curl -X POST http://localhost:4000/books/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "publishedYear": 1925,
    "price": 15.99,
    "quantity": 5
  }'
```

### Get All Books
```bash
curl http://localhost:4000/books/
```

### Issue a Book
```bash
curl -X POST http://localhost:4000/issued-books/ \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "<book_id>",
    "bookName": "The Great Gatsby",
    "studentName": "John Doe",
    "returnDate": "2025-12-15"
  }'
```

## Project Structure

```
lib_api/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── Bookcontroller.js  # Book CRUD operations
│   │   └── issueBookController.js  # Book issuing operations
│   ├── models/
│   │   ├── Book.js            # Book schema
│   │   ├── IssueBook.js       # Issue book schema
│   │   └── User.js            # User schema
│   └── routes/
│       ├── BookRouter.js      # Book routes
│       └── IssueBookRouter.js # Issue book routes
├── server.js                  # Entry point
├── .env                       # Environment variables
├── .env.example              # Environment template
└── package.json              # Dependencies
```

## Environment Variables

- `PORT` - Server port (default: 4000)
- `MONGODB_URI` - MongoDB Atlas connection string

## License

ISC

## Author

Bankim Kamila
