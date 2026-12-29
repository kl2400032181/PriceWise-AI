
package com.pricewise.backend.service;

import com.pricewise.backend.dto.ReviewRequest;
import com.pricewise.backend.dto.ReviewResponse;
import com.pricewise.backend.dto.ReviewSummaryResponse;
import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.Review;
import com.pricewise.backend.entity.User;
import com.pricewise.backend.repository.ProductRepository;
import com.pricewise.backend.repository.ReviewRepository;
import com.pricewise.backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Submit a review from an authenticated user
    @Transactional
    public ReviewResponse submitReview(
            Long productId,
            String email,
            ReviewRequest request) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getRating() == null ||
                request.getRating() < 1 ||
                request.getRating() > 5) {
            throw new IllegalArgumentException(
                    "Rating must be between 1 and 5");
        }

        if (request.getReviewText() == null ||
                request.getReviewText().trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Review text cannot be empty");
        }

        Review review = new Review();
        review.setProduct(product);
        review.setReviewerName(user.getName());
        review.setRating(request.getRating());
        review.setReviewText(request.getReviewText().trim());
        review.setDemoData(false);

        Review savedReview = reviewRepository.save(review);

        return new ReviewResponse(
                savedReview.getId(),
                savedReview.getReviewerName(),
                savedReview.getRating(),
                savedReview.getReviewText(),
                savedReview.getCreatedAt(),
                savedReview.isDemoData()
        );
    }

    // Get all reviews for a product, newest first
    public List<ReviewResponse> getReviewsByProductId(Long productId) {

        if (!productRepository.existsById(productId)) {
            throw new RuntimeException("Product not found");
        }

        List<Review> reviews =
                reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);

        return reviews.stream()
                .map(review -> new ReviewResponse(
                        review.getId(),
                        review.getReviewerName(),
                        review.getRating(),
                        review.getReviewText(),
                        review.getCreatedAt(),
                        review.isDemoData()
                ))
                .toList();
    }

    // Calculate review statistics for a product
    public ReviewSummaryResponse getReviewSummary(Long productId) {

        if (!productRepository.existsById(productId)) {
            throw new RuntimeException("Product not found");
        }

        List<Review> reviews =
                reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);

        long totalReviews = reviews.size();

        Map<Integer, Long> distribution = new TreeMap<>();

        for (int rating = 1; rating <= 5; rating++) {
            distribution.put(rating, 0L);
        }

        if (totalReviews == 0) {
            return new ReviewSummaryResponse(
                    0.0, 0, distribution, 0, 0, 0
            );
        }

        double averageRating = reviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);

        distribution.putAll(
                reviews.stream()
                        .collect(Collectors.groupingBy(
                                Review::getRating,
                                Collectors.counting()
                        ))
        );

        long positive = reviews.stream()
                .filter(review -> review.getRating() >= 4)
                .count();

        long neutral = reviews.stream()
                .filter(review -> review.getRating() == 3)
                .count();

        long negative = reviews.stream()
                .filter(review -> review.getRating() <= 2)
                .count();

        return new ReviewSummaryResponse(
                Math.round(averageRating * 100.0) / 100.0,
                totalReviews,
                distribution,
                positive,
                neutral,
                negative
        );
    }
}
