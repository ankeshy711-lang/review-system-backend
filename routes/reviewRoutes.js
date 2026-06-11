const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

router.route('/')
    .get(reviewController.getReviews)
    .post(reviewController.createReview);

router.route('/:id')
    .put(reviewController.updateReview)
    .delete(reviewController.deleteReview);

router.route('/:id/report')
    .patch(reviewController.reportReview);

module.exports = router;
