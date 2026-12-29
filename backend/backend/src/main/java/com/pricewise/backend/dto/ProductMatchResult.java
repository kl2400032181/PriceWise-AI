
package com.pricewise.backend.dto;

public class ProductMatchResult {

    private final Long offerId;
    private final String retailerName;
    private final String retailerProductTitle;
    private final double similarityScore;
    private final String matchStatus;

    public ProductMatchResult(
            Long offerId,
            String retailerName,
            String retailerProductTitle,
            double similarityScore,
            String matchStatus) {

        this.offerId = offerId;
        this.retailerName = retailerName;
        this.retailerProductTitle = retailerProductTitle;
        this.similarityScore = similarityScore;
        this.matchStatus = matchStatus;
    }

    public Long getOfferId() {
        return offerId;
    }

    public String getRetailerName() {
        return retailerName;
    }

    public String getRetailerProductTitle() {
        return retailerProductTitle;
    }

    public double getSimilarityScore() {
        return similarityScore;
    }

    public String getMatchStatus() {
        return matchStatus;
    }
}
