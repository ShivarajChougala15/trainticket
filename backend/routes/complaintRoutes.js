const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, updateStatus } = require('../controllers/complaintController');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access Denied' });

    try {
        const verified = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (error) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};

router.post('/', verifyToken, createComplaint);
router.get('/', verifyToken, getComplaints);
router.patch('/:id', verifyToken, updateStatus);

module.exports = router;
