
package com.pricewise.backend.dto;

import java.util.Map;

public class ReviewSummaryResponse {

    private Double averageRating;
    private long totalReviews;
    private Map<Integer, Long> ratingDistribution;
    private long positiveReviews;
    private long neutralReviews;
    private long negativeReviews;

    public ReviewSummaryResponse() {
    }

    public ReviewSummaryResponse(
            Double averageRating,
            long totalReviews,
            Map<Integer, Long> ratingDistribution,
            long positiveReviews,
            long neutralReviews,
            long negativeReviews) {

        this.averageRating = averageRating;
        this.totalReviews = totalReviews;
        this.ratingDistribution = ratingDistribution;
        this.positiveReviews = positiveReviews;
        this.neutralReviews = neutralReviews;
        this.negativeReviews = negativeReviews;
    }

    public Double getAverageRating() {
        return averageRating;
    }

    public long getTotalReviews() {
        return totalReviews;
    }

    public Map<Integer, Long> getRatingDistribution() {
        return ratingDistribution;
    }

    public long getPositiveReviews() {
        return positiveReviews;
    }

    public long getNeutralReviews() {
        return neutralReviews;
    }

    public long getNegativeReviews() {
        return negativeReviews;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public void setTotalReviews(long totalReviews) {
        this.totalReviews = totalReviews;
    }

    public void setRatingDistribution(Map<Integer, Long> ratingDistribution) {
        this.ratingDistribution = ratingDistribution;
    }

    public void setPositiveReviews(long positiveReviews) {
        this.positiveReviews = positiveReviews;
    }

    public void setNeutralReviews(long neutralReviews) {
        this.neutralReviews = neutralReviews;
    }

    public void setNegativeReviews(long negativeReviews) {
        this.negativeReviews = negativeReviews;
    }
}
