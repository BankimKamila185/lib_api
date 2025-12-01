const mongoose = require('mongoose');

const issueBookSchema = new mongoose.Schema({
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    },
    bookName: {
        type: String,
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    issueDate: {
        type: Date,
        default: Date.now,
        required: true
    },
    returnDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['Issued', 'Returned'],
        default: 'Issued'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});


const IssueBook = mongoose.model('IssueBook', issueBookSchema);

module.exports = IssueBook;
