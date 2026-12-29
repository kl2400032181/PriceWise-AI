
package com.pricewise.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PriceHistoryResponse {

    private Long id;
    private Long offerId;
    private String retailerName;
    private BigDecimal price;
    private LocalDateTime recordedAt;

    public PriceHistoryResponse(
            Long id,
            Long offerId,
            String retailerName,
            BigDecimal price,
            LocalDateTime recordedAt) {

        this.id = id;
        this.offerId = offerId;
        this.retailerName = retailerName;
        this.price = price;
        this.recordedAt = recordedAt;
    }

    public Long getId() {
        return id;
    }

    public Long getOfferId() {
        return offerId;
    }

    public String getRetailerName() {
        return retailerName;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public LocalDateTime getRecordedAt() {
        return recordedAt;
    }
}
