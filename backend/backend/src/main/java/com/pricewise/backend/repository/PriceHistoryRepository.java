
package com.pricewise.backend.repository;

import com.pricewise.backend.entity.PriceHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PriceHistoryRepository
        extends JpaRepository<PriceHistory, Long> {

    List<PriceHistory> findByRetailerOfferIdOrderByRecordedAtAsc(
            Long offerId
    );

    Optional<PriceHistory>
    findTopByRetailerOfferIdOrderByRecordedAtDesc(Long offerId);
}
