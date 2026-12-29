
package com.pricewise.backend.matching;

import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.RetailerOffer;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
public class ProductSimilarityCalculator {

    private static final Pattern ATTRIBUTE_PATTERN =
        Pattern.compile(
            "(?i)\\b(ram|storage|size|color|colour|capacity)\\s*[:=]\\s*([a-z0-9.+-]+)"
        );

    public double calculateSimilarity(Product product, RetailerOffer offer) {

        if (product == null || offer == null) {
            return 0.0;
        }

        // Reject known brand, model or category conflicts.
        if (isDifferent(product.getBrand(), offer.getRetailerBrand())) {
            return 0.0;
        }

        if (isDifferent(product.getModel(), offer.getRetailerModel())) {
            return 0.0;
        }

        if (isDifferent(product.getCategory(), offer.getRetailerCategory())) {
            return 0.0;
        }

        // Reject known variant conflicts.
        if (hasVariantConflict(
                product.getVariantAttributes(),
                offer.getVariantAttributes())) {
            return 0.0;
        }

        double score = 0.0;

        // Fixed weights: missing information does not increase the score.
        if (present(product.getBrand())
                && present(offer.getRetailerBrand())) {
            score += 20.0;
        }

        if (present(product.getModel())
                && present(offer.getRetailerModel())) {
            score += 25.0;
        }

        if (present(product.getCategory())
                && present(offer.getRetailerCategory())) {
            score += 10.0;
        }

        if (present(product.getProductName())
                && present(offer.getRetailerProductTitle())) {
            score += 15.0 * calculateTextSimilarity(
                    product.getProductName(),
                    offer.getRetailerProductTitle()
            );
        }

        if (present(product.getSpecifications())
                && present(offer.getRetailerSpecifications())) {
            score += 10.0 * calculateTextSimilarity(
                    product.getSpecifications(),
                    offer.getRetailerSpecifications()
            );
        }

        // Variant evidence contributes only when both sides provide it.
        Map<String, String> masterVariants =
                extractAttributes(product.getVariantAttributes());

        Map<String, String> retailerVariants =
                extractAttributes(offer.getVariantAttributes());

        if (!masterVariants.isEmpty() && !retailerVariants.isEmpty()) {

            int comparable = 0;
            int matched = 0;

            for (Map.Entry<String, String> entry : masterVariants.entrySet()) {

                String retailerValue = retailerVariants.get(entry.getKey());

                if (retailerValue != null) {
                    comparable++;

                    if (retailerValue.equals(entry.getValue())) {
                        matched++;
                    }
                }
            }

            if (comparable > 0) {
                score += 20.0 * ((double) matched / comparable);
            }
        }

        return Math.round(score * 100.0) / 100.0;
    }

    private boolean hasVariantConflict(
            String masterAttributes,
            String retailerAttributes) {

        Map<String, String> master =
                extractAttributes(masterAttributes);

        Map<String, String> retailer =
                extractAttributes(retailerAttributes);

        for (Map.Entry<String, String> entry : master.entrySet()) {

            String retailerValue = retailer.get(entry.getKey());

            if (retailerValue != null
                    && !retailerValue.equals(entry.getValue())) {
                return true;
            }
        }

        return false;
    }

    private Map<String, String> extractAttributes(String text) {

        Map<String, String> attributes = new HashMap<>();

        if (!present(text)) {
            return attributes;
        }

        Matcher matcher = ATTRIBUTE_PATTERN.matcher(text);

        while (matcher.find()) {

            String key = normalize(matcher.group(1));
            String value = normalize(matcher.group(2));

            if (key.equals("colour")) {
                key = "color";
            }

            attributes.put(key, value);
        }

        return attributes;
    }

    private double calculateTextSimilarity(String first, String second) {

        Set<String> firstWords = tokenize(first);
        Set<String> secondWords = tokenize(second);

        if (firstWords.isEmpty() || secondWords.isEmpty()) {
            return 0.0;
        }

        Set<String> intersection = new HashSet<>(firstWords);
        intersection.retainAll(secondWords);

        Set<String> union = new HashSet<>(firstWords);
        union.addAll(secondWords);

        return (double) intersection.size() / union.size();
    }

    private Set<String> tokenize(String text) {

        String normalized = normalize(text);

        if (normalized.isBlank()) {
            return Set.of();
        }

        return new HashSet<>(
                Arrays.asList(normalized.split("\\s+"))
        );
    }

    private boolean isDifferent(String first, String second) {

        if (!present(first) || !present(second)) {
            return false;
        }

        return !normalize(first).equals(normalize(second));
    }

    private String normalize(String text) {

        if (text == null) {
            return "";
        }

        return text.toLowerCase(Locale.ROOT)
                .replace("[demo data]", "")
                .replaceAll("[^a-z0-9]+", " ")
                .trim()
                .replaceAll("\\s+", " ");
    }

    private boolean present(String text) {
        return text != null && !text.isBlank();
    }
}
