const pool = require('../config/db');

// @desc    Get all reviews
// @route   GET /api/reviews
exports.getReviews = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Product_Review ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching reviews' });
    }
};

// @desc    Create a new review
// @route   POST /api/reviews
exports.createReview = async (req, res) => {
    const { product_id, user_id, username, rating, review_text } = req.body;

    // Validation
    if (!product_id || !Number.isInteger(product_id)) {
        return res.status(400).json({ message: 'product_id is required and must be an integer' });
    }
    if (!user_id || !Number.isInteger(user_id)) {
        return res.status(400).json({ message: 'user_id is required and must be an integer' });
    }
    if (!username || username.trim() === '') {
        return res.status(400).json({ message: 'username is required' });
    }
    if (!rating || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'rating is required and must be an integer between 1 and 5' });
    }
    if (review_text && review_text.length > 1000) {
        return res.status(400).json({ message: 'review_text cannot exceed 1000 characters' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO Product_Review (product_id, user_id, username, rating, review_text) VALUES (?, ?, ?, ?, ?)',
            [product_id, user_id, username, rating, review_text]
        );
        
        const newReviewId = result.insertId;
        const [newReview] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [newReviewId]);
        
        res.status(201).json(newReview[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error creating review' });
    }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
exports.updateReview = async (req, res) => {
    const review_id = req.params.id;
    const { rating, review_text } = req.body;

    if (!rating || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'rating is required and must be an integer between 1 and 5' });
    }
    if (review_text && review_text.length > 1000) {
        return res.status(400).json({ message: 'review_text cannot exceed 1000 characters' });
    }

    try {
        // Check if review exists
        const [existing] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [review_id]);
        if (existing.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }

        await pool.query(
            'UPDATE Product_Review SET rating = ?, review_text = ? WHERE review_id = ?',
            [rating, review_text, review_id]
        );

        const [updatedReview] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [review_id]);
        
        res.status(200).json(updatedReview[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error updating review' });
    }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
exports.deleteReview = async (req, res) => {
    const review_id = req.params.id;

    try {
        const [existing] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [review_id]);
        if (existing.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }

        await pool.query('DELETE FROM Product_Review WHERE review_id = ?', [review_id]);
        
        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error deleting review' });
    }
};

// @desc    Report a review
// @route   PATCH /api/reviews/:id/report
exports.reportReview = async (req, res) => {
    const review_id = req.params.id;

    try {
        const [existing] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [review_id]);
        if (existing.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }

        await pool.query("UPDATE Product_Review SET status = 'Reported' WHERE review_id = ?", [review_id]);
        
        const [updatedReview] = await pool.query('SELECT * FROM Product_Review WHERE review_id = ?', [review_id]);

        res.status(200).json({ message: 'Review reported successfully', review: updatedReview[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error reporting review' });
    }
};
