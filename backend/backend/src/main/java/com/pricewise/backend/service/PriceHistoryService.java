
package com.pricewise.backend.service;

import com.pricewise.backend.dto.PriceHistoryResponse;
import com.pricewise.backend.entity.PriceHistory;
import com.pricewise.backend.entity.RetailerOffer;
import com.pricewise.backend.repository.PriceHistoryRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class PriceHistoryService {

    private final PriceHistoryRepository priceHistoryRepository;

    public PriceHistoryService(
            PriceHistoryRepository priceHistoryRepository) {

        this.priceHistoryRepository = priceHistoryRepository;
    }

    // Record price only when it is new or has changed
    @Transactional
    public PriceHistory recordPriceIfChanged(RetailerOffer offer) {

        if (offer.getPrice() == null) {
            throw new IllegalArgumentException(
                    "Cannot record a null price"
            );
        }

        BigDecimal currentPrice =
                BigDecimal.valueOf(offer.getPrice());

        Optional<PriceHistory> latestHistory =
                priceHistoryRepository
                        .findTopByRetailerOfferIdOrderByRecordedAtDesc(
                                offer.getId()
                        );

        if (latestHistory.isPresent()
                && latestHistory.get().getPrice()
                        .compareTo(currentPrice) == 0) {

            return latestHistory.get();
        }

        PriceHistory history =
                new PriceHistory(offer, currentPrice);

        return priceHistoryRepository.save(history);
    }

    // Retrieve historical prices as DTOs
    @Transactional(readOnly = true)
    public List<PriceHistoryResponse> getPriceHistory(Long offerId) {

        List<PriceHistory> historyList =
                priceHistoryRepository
                        .findByRetailerOfferIdOrderByRecordedAtAsc(
                                offerId
                        );

        return historyList.stream()
                .map(history -> new PriceHistoryResponse(
                        history.getId(),
                        history.getRetailerOffer().getId(),
                        history.getRetailerOffer().getRetailerName(),
                        history.getPrice(),
                        history.getRecordedAt()
                ))
                .toList();
    }
}
