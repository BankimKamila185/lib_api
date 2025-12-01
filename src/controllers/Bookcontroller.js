const Book = require("../models/Book");

// Get all books
const getAllbooks = async (request, response) => {
    try {
        const books = await Book.find();
        response.status(200).json(books);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};


// Get book by ID
const getBookById = async (request, response) => {
    try {
        const book = await Book.findById(request.params.id);
        if (!book) {
            return response.status(404).json({ message: "Book Not Found" });
        }
        response.status(200).json(book);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Create a new book
const createBook = async (request, response) => {
    try {
        const { title, author, publishedYear, price, quantity } = request.body;

        if (!title || !author || !publishedYear || !price || !quantity) {
            return response.status(400).json({ message: "Please Provide all the Required Fields" });
        }

        const newBook = new Book({
            title,
            author,
            publishedYear,
            price,
            quantity,
            status: "Available"
        });

        const savedBook = await newBook.save();
        response.status(201).json({ message: "Book Created Successfully", data: savedBook });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};


// Update a book
const updateBook = async (request, response) => {
    try {
        const { title, author, publishedYear, price, quantity } = request.body;

        if (!title || !author || !publishedYear || !price || !quantity) {
            return response.status(400).json({ message: "Please Provide all fields to update" });
        }

        const updatedBook = await Book.findByIdAndUpdate(
            request.params.id,
            { title, author, publishedYear, price, quantity },
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return response.status(404).json({ message: "Book Not Found" });
        }

        response.status(200).json({ message: "Book Updated Successfully", data: updatedBook });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Delete a book
const deleteBook = async (request, response) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(request.params.id);

        if (!deletedBook) {
            return response.status(404).json({ message: "Book Not Found" });
        }
        
        response.status(200).json({ message: "Book Deleted Successfully" });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

module.exports = { getAllbooks, getBookById, createBook, updateBook, deleteBook };