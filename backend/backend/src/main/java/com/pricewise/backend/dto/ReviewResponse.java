
package com.pricewise.backend.dto;

import java.time.LocalDateTime;

public class ReviewResponse {

    private Long id;
    private String reviewerName;
    private Integer rating;
    private String reviewText;
    private LocalDateTime createdAt;
    private boolean demoData;

    public ReviewResponse() {
    }

    public ReviewResponse(
            Long id,
            String reviewerName,
            Integer rating,
            String reviewText,
            LocalDateTime createdAt,
            boolean demoData) {
        this.id = id;
        this.reviewerName = reviewerName;
        this.rating = rating;
        this.reviewText = reviewText;
        this.createdAt = createdAt;
        this.demoData = demoData;
    }

    public Long getId() {
        return id;
    }

    public String getReviewerName() {
        return reviewerName;
    }

    public Integer getRating() {
        return rating;
    }

    public String getReviewText() {
        return reviewText;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public boolean isDemoData() {
        return demoData;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setReviewerName(String reviewerName) {
        this.reviewerName = reviewerName;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public void setReviewText(String reviewText) {
        this.reviewText = reviewText;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setDemoData(boolean demoData) {
        this.demoData = demoData;
    }
}
