const Complaint = require('../models/Complaint');

// Create Complaint
exports.createComplaint = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;
        const newComplaint = new Complaint({
            title,
            description,
            category,
            priority,
            user: req.user.id // Assuming user ID is attached to req by middleware
        });
        await newComplaint.save();
        res.status(201).json(newComplaint);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Complaints (User: own, Admin: all)
exports.getComplaints = async (req, res) => {
    try {
        let complaints;
        if (req.user.role === 'admin') {
            complaints = await Complaint.find().populate('user', 'name email');
        } else {
            complaints = await Complaint.find({ user: req.user.id });
        }
        res.status(200).json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Complaint Status (Admin only)
exports.updateStatus = async (req, res) => {
    try {
        // Only admin can update status - check in middleware or here
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { status, adminResponse } = req.body;
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            {
                status,
                adminResponse,
                resolvedAt: status === 'resolved' ? Date.now() : null
            },
            { new: true }
        );
        res.status(200).json(complaint);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
