
package com.pricewise.backend.service;

import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.RetailerOffer;
import com.pricewise.backend.repository.RetailerOfferRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class ComparisonService {

    private final RetailerOfferRepository offerRepository;

    public ComparisonService(RetailerOfferRepository offerRepository) {
        this.offerRepository = offerRepository;
    }

    public List<RetailerOffer> getOffersForProduct(Long productId) {

        return offerRepository.findByProductId(productId)
                .stream()
                .sorted(Comparator.comparing(
                        RetailerOffer::getPrice,
                        Comparator.nullsLast(Comparator.naturalOrder())
                ))
                .toList();
    }

    public Optional<RetailerOffer> getLowestAvailableOffer(Long productId) {

        return getOffersForProduct(productId)
                .stream()
                .filter(offer -> Boolean.TRUE.equals(offer.getAvailability()))
                .filter(offer -> offer.getPrice() != null)
                .min(Comparator.comparing(RetailerOffer::getPrice));
    }
}
