const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection URI from environment variable or default
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/libraryDB';

// Connection options for better stability
const options = {
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
};

// Connect to MongoDB
mongoose.connect(MONGODB_URI, options)
    .then(() => {
        console.log('✅ MongoDB connected successfully');
        console.log(`📦 Database: ${mongoose.connection.name}`);
    })
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1); // Exit if cannot connect to database
    });

const db = mongoose.connection;

// Connection events
db.on('connected', () => {
    console.log('🔗 Mongoose connected to MongoDB');
});

db.on('error', (err) => {
    console.error('❌ Mongoose connection error:', err);
});

db.on('disconnected', () => {
    console.log('🔌 Mongoose disconnected from MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
    await db.close();
    console.log('🛑 MongoDB connection closed due to app termination');
    process.exit(0);
});

module.exports = db;



