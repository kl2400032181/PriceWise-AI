
package com.pricewise.backend.scheduler;

import com.pricewise.backend.entity.RetailerOffer;
import com.pricewise.backend.repository.RetailerOfferRepository;
import com.pricewise.backend.service.PriceHistoryService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class PriceHistoryScheduler {

    private static final Logger logger =
            LoggerFactory.getLogger(PriceHistoryScheduler.class);

    private final RetailerOfferRepository offerRepository;
    private final PriceHistoryService priceHistoryService;

    public PriceHistoryScheduler(
            RetailerOfferRepository offerRepository,
            PriceHistoryService priceHistoryService) {

        this.offerRepository = offerRepository;
        this.priceHistoryService = priceHistoryService;
    }

    // Run 10 seconds after startup, then every 6 hours
    @Scheduled(
        initialDelay = 10000,
        fixedDelay = 21600000
    )
    public void trackPrices() {

        logger.info("Starting scheduled price-history tracking");

        for (RetailerOffer offer : offerRepository.findAll()) {

            try {
                if (!Boolean.TRUE.equals(offer.getAvailability())) {
                    continue;
                }

                priceHistoryService.recordPriceIfChanged(offer);

                logger.info(
                    "Price checked for offer ID: {}",
                    offer.getId()
                );

            } catch (RuntimeException exception) {

                logger.warn(
                    "Could not record price for offer ID: {}",
                    offer.getId(),
                    exception
                );
            }
        }

        logger.info("Scheduled price-history tracking completed");
    }
}
