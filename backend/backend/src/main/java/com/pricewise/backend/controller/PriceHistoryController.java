
package com.pricewise.backend.controller;

import com.pricewise.backend.dto.PriceHistoryResponse;
import com.pricewise.backend.service.PriceHistoryService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/price-history")
@CrossOrigin(origins = "http://localhost:5173")
public class PriceHistoryController {

    private final PriceHistoryService priceHistoryService;

    public PriceHistoryController(
            PriceHistoryService priceHistoryService) {

        this.priceHistoryService = priceHistoryService;
    }

    // Get price history for a retailer offer
    @GetMapping("/{offerId}")
    public List<PriceHistoryResponse> getPriceHistory(
            @PathVariable Long offerId) {

        return priceHistoryService.getPriceHistory(offerId);
    }
}
