
package com.pricewise.backend.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "retailer_offers")
public class RetailerOffer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // A listing can initially exist without a matched master product.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = true)
    @JsonBackReference
    private Product product;

    @Column(name = "retailer_name", nullable = false)
    private String retailerName;

    @Column(name = "retailer_product_title", nullable = false)
    private String retailerProductTitle;

    // Retailer-specific product information
    @Column(name = "retailer_brand")
    private String retailerBrand;

    @Column(name = "retailer_model")
    private String retailerModel;

    @Column(name = "retailer_category")
    private String retailerCategory;

    @Column(name = "retailer_specifications", columnDefinition = "TEXT")
    private String retailerSpecifications;

    // Examples: RAM=8GB, Storage=128GB, Color=Black
    @Column(name = "variant_attributes", columnDefinition = "TEXT")
    private String variantAttributes;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Boolean availability = true;

    @Column(name = "product_url", length = 1000, nullable = false)
    private String productUrl;

    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

    @PrePersist
    @PreUpdate
    protected void onUpdate() {
        this.lastUpdated = LocalDateTime.now();
    }

    public RetailerOffer() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public String getRetailerName() { return retailerName; }
    public void setRetailerName(String retailerName) { this.retailerName = retailerName; }

    public String getRetailerProductTitle() { return retailerProductTitle; }
    public void setRetailerProductTitle(String retailerProductTitle) { this.retailerProductTitle = retailerProductTitle; }

    public String getRetailerBrand() { return retailerBrand; }
    public void setRetailerBrand(String retailerBrand) { this.retailerBrand = retailerBrand; }

    public String getRetailerModel() { return retailerModel; }
    public void setRetailerModel(String retailerModel) { this.retailerModel = retailerModel; }

    public String getRetailerCategory() { return retailerCategory; }
    public void setRetailerCategory(String retailerCategory) { this.retailerCategory = retailerCategory; }

    public String getRetailerSpecifications() { return retailerSpecifications; }
    public void setRetailerSpecifications(String retailerSpecifications) {
        this.retailerSpecifications = retailerSpecifications;
    }

    public String getVariantAttributes() { return variantAttributes; }
    public void setVariantAttributes(String variantAttributes) {
        this.variantAttributes = variantAttributes;
    }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Boolean getAvailability() { return availability; }
    public void setAvailability(Boolean availability) { this.availability = availability; }

    public String getProductUrl() { return productUrl; }
    public void setProductUrl(String productUrl) { this.productUrl = productUrl; }

    public LocalDateTime getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(LocalDateTime lastUpdated) { this.lastUpdated = lastUpdated; }
}
