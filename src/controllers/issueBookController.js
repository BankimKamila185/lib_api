const IssueBook = require("../models/IssueBook");
const Book = require("../models/Book");

// Issue a book
const issueBook = async (request, response) => {
    try {
        const { bookId, bookName, studentName, returnDate } = request.body;

        if (!bookId || !bookName || !studentName || !returnDate) {
            return response.status(400).json({ message: "Please provide all required fields" });
        }

        // Check if book exists and is available
        const book = await Book.findById(bookId);
        if (!book) {
            return response.status(404).json({ message: "Book not found" });
        }

        if (book.quantity <= 0) {
            return response.status(400).json({ message: "Book is not available" });
        }

        // Create issue record
        const newIssue = new IssueBook({
            bookId,
            bookName,
            studentName,
            returnDate,
            status: "Issued"
        });

        const savedIssue = await newIssue.save();

        // Update book quantity
        book.quantity -= 1;
        if (book.quantity === 0) {
            book.status = "Not Available";
        }
        await book.save();

        response.status(201).json({
            message: "Book issued successfully",
            data: savedIssue
        });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Return a book
const returnBook = async (request, response) => {
    try {
        const issueId = request.params.id;

        const issueRecord = await IssueBook.findById(issueId);
        if (!issueRecord) {
            return response.status(404).json({ message: "Issue record not found" });
        }

        if (issueRecord.status === "Returned") {
            return response.status(400).json({ message: "Book already returned" });
        }

        // Update issue record
        issueRecord.status = "Returned";
        await issueRecord.save();

        // Update book quantity
        const book = await Book.findById(issueRecord.bookId);
        if (book) {
            book.quantity += 1;
            book.status = "Available";
            await book.save();
        }

        response.status(200).json({
            message: "Book returned successfully",
            data: issueRecord
        });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Get all issued books
const getAllIssuedBooks = async (request, response) => {
    try {
        const issuedBooks = await IssueBook.find().populate('bookId');
        response.status(200).json(issuedBooks);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Get issued book by ID
const getIssuedBookById = async (request, response) => {
    try {
        const issueRecord = await IssueBook.findById(request.params.id).populate('bookId');
        if (!issueRecord) {
            return response.status(404).json({ message: "Issue record not found" });
        }
        response.status(200).json(issueRecord);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
};

module.exports = {
    issueBook,
    returnBook,
    getAllIssuedBooks,
    getIssuedBookById
};
