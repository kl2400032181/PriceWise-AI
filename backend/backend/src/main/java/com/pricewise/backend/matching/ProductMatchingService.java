
package com.pricewise.backend.matching;

import com.pricewise.backend.dto.ProductMatchResult;
import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.RetailerOffer;
import com.pricewise.backend.repository.ProductRepository;
import com.pricewise.backend.repository.RetailerOfferRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class ProductMatchingService {

    private final ProductRepository productRepository;
    private final RetailerOfferRepository offerRepository;
    private final ProductSimilarityCalculator similarityCalculator;

    public ProductMatchingService(
            ProductRepository productRepository,
            RetailerOfferRepository offerRepository,
            ProductSimilarityCalculator similarityCalculator) {

        this.productRepository = productRepository;
        this.offerRepository = offerRepository;
        this.similarityCalculator = similarityCalculator;
    }

    public List<ProductMatchResult> findMatches(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found: " + productId));

        List<RetailerOffer> unmatchedOffers =
                offerRepository.findByProductIsNull();

        return unmatchedOffers.stream()
                .map(offer -> {

                    double score =
                            similarityCalculator.calculateSimilarity(product, offer);

                    String status = classifyMatch(product, offer, score);

                    return new ProductMatchResult(
                            offer.getId(),
                            offer.getRetailerName(),
                            offer.getRetailerProductTitle(),
                            score,
                            status
                    );
                })
                .toList();
    }

    private String classifyMatch(
            Product product,
            RetailerOffer offer,
            double score) {

        if (score == 0) {
            return "LOW_CONFIDENCE";
        }

        boolean hasBrand = present(product.getBrand())
                && present(offer.getRetailerBrand());

        boolean hasModel = present(product.getModel())
                && present(offer.getRetailerModel());

        boolean hasCategory = present(product.getCategory())
                && present(offer.getRetailerCategory());

        Map<String, String> masterVariants =
                extractAttributes(product.getVariantAttributes());

        Map<String, String> retailerVariants =
                extractAttributes(offer.getVariantAttributes());

        boolean variantsComplete = masterVariants.isEmpty()
                || masterVariants.keySet().stream()
                .allMatch(retailerVariants::containsKey);

        if (!hasBrand || !hasModel || !hasCategory) {
            return "INSUFFICIENT_DATA";
        }

        if (!variantsComplete) {
            return "INSUFFICIENT_DATA";
        }

        if (score >= 85) {
            return "HIGH_CONFIDENCE";
        }

        if (score >= 65) {
            return "POSSIBLE_MATCH_REQUIRES_REVIEW";
        }

        return "LOW_CONFIDENCE";
    }

    private Map<String, String> extractAttributes(String text) {

        if (text == null || text.isBlank()) {
            return Map.of();
        }

        Map<String, String> attributes = new java.util.HashMap<>();

        java.util.regex.Matcher matcher =
                java.util.regex.Pattern.compile(
                        "(?i)\\b(ram|storage|size|color|colour|capacity)\\s*[:=]\\s*([a-z0-9.+-]+)"
                ).matcher(text);

        while (matcher.find()) {
            String key = matcher.group(1).toLowerCase();

            if (key.equals("colour")) {
                key = "color";
            }

            attributes.put(key, matcher.group(2).toLowerCase());
        }

        return attributes;
    }

    private boolean present(String value) {
        return value != null && !value.isBlank();
    }
}
