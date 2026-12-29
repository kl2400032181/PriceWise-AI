
package com.pricewise.backend.dto;

import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.RetailerOffer;

import java.util.List;

public class ProductComparisonResponse {

    private Product product;

    private List<RetailerOffer> offers;

    private RetailerOffer lowestAvailableOffer;

    public ProductComparisonResponse(
            Product product,
            List<RetailerOffer> offers,
            RetailerOffer lowestAvailableOffer) {

        this.product = product;
        this.offers = offers;
        this.lowestAvailableOffer = lowestAvailableOffer;
    }

    public Product getProduct() {
        return product;
    }

    public List<RetailerOffer> getOffers() {
        return offers;
    }

    public RetailerOffer getLowestAvailableOffer() {
        return lowestAvailableOffer;
    }
}
