
package com.pricewise.backend.controller;

import com.pricewise.backend.dto.ReviewRequest;
import com.pricewise.backend.dto.ReviewResponse;
import com.pricewise.backend.dto.ReviewSummaryResponse;
import com.pricewise.backend.service.ReviewService;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products/{productId}/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // Get all reviews for a product
    @GetMapping
    public List<ReviewResponse> getReviews(
            @PathVariable Long productId) {

        return reviewService.getReviewsByProductId(productId);
    }

    // Get review statistics
    @GetMapping("/summary")
    public ReviewSummaryResponse getReviewSummary(
            @PathVariable Long productId) {

        return reviewService.getReviewSummary(productId);
    }

    // Submit a review (login required)
    @PostMapping
    public ReviewResponse submitReview(
            @PathVariable Long productId,
            @RequestBody ReviewRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        return reviewService.submitReview(
                productId,
                userDetails.getUsername(),
                request
        );
    }
}
