
package com.pricewise.backend.repository;

import com.pricewise.backend.entity.RetailerOffer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RetailerOfferRepository
        extends JpaRepository<RetailerOffer, Long> {

    List<RetailerOffer> findByProductId(Long productId);

    List<RetailerOffer> findByProductIsNull();
}
