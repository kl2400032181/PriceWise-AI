
package com.pricewise.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "price_history")
public class PriceHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "offer_id", nullable = false)
    private RetailerOffer retailerOffer;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private LocalDateTime recordedAt;

    public PriceHistory() {
    }

    public PriceHistory(
            RetailerOffer retailerOffer,
            BigDecimal price) {

        this.retailerOffer = retailerOffer;
        this.price = price;
        this.recordedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public RetailerOffer getRetailerOffer() {
        return retailerOffer;
    }

    public void setRetailerOffer(RetailerOffer retailerOffer) {
        this.retailerOffer = retailerOffer;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public LocalDateTime getRecordedAt() {
        return recordedAt;
    }

    public void setRecordedAt(LocalDateTime recordedAt) {
        this.recordedAt = recordedAt;
    }
}
