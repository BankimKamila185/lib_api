const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./src/config/db');
const app = express();
const bookRouter = require('./src/routes/BookRouter');
const issueBookRouter = require('./src/routes/IssueBookRouter');

// Middleware
app.use(express.json());
app.use(cors());

// Request logger
const requestLogger = (req, res, next) => {
    console.log(`${req.method} ${req.path} ${new Date().toISOString()}`);
    next();
};

app.use(requestLogger);

// Routes
app.get('/', (request, response) => {
    response.status(200).json({
        message: 'Welcome to the Library Management API',
        endpoints: {
            health: '/health',
            books: '/books/',
            issuedBooks: '/issued-books/'
        }
    });
});

app.get('/health', (request, response) => {
    response.status(200).json({
        status: 'OK',
        message: "Server is Running Successfully"
    });
});

app.use('/books/', bookRouter);
app.use('/issued-books/', issueBookRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);

})

