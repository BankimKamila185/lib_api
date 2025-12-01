const express = require('express');
const { issueBook, returnBook, getAllIssuedBooks, getIssuedBookById } = require('../controllers/issueBookController');
const router = express.Router();

router.get('/', getAllIssuedBooks);
router.get('/:id', getIssuedBookById);
router.post('/', issueBook);
router.put('/:id/return', returnBook);

module.exports = router;
