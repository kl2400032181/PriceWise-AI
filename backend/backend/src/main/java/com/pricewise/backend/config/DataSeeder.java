
package com.pricewise.backend.config;

import com.pricewise.backend.entity.Product;
import com.pricewise.backend.entity.RetailerOffer;
import com.pricewise.backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedDemoProducts(ProductRepository productRepository) {
        return args -> {

            if (productRepository.count() > 0) {
                return;
            }

            // PRODUCT 1: Louis Philippe Chinos
            Product slimTrousers = new Product();
            slimTrousers.setBrand("Louis Philippe");
            slimTrousers.setModel("LP-CHINO-01");
            slimTrousers.setProductName(
                    "[DEMO DATA] Men Slim Fit Cotton Chino Trousers");
            slimTrousers.setCategory("Trousers");
            slimTrousers.setSpecifications(
                    "100% Cotton, Slim Fit, Stretchable Waistband, Formal & Smart Casual");
            slimTrousers.setImageUrl(
                    "https://placehold.co/600x400?text=Slim+Chino+Trousers+(Demo)");
            slimTrousers.setRating(4.3);

            RetailerOffer flipkartOffer = offer(
                    slimTrousers,
                    "Flipkart",
                    "[DEMO DATA] Louis Philippe Men Slim Fit Chino Trousers - Navy",
                    1299.0,
                    true,
                    "https://www.flipkart.com/search?q=slim+fit+chino+trousers"
            );

            RetailerOffer amazonOffer = offer(
                    slimTrousers,
                    "Amazon",
                    "[DEMO DATA] Louis Philippe Slim Fit Cotton Trousers for Men",
                    1399.0,
                    true,
                    "https://www.amazon.in/s?k=slim+fit+cotton+trousers+men"
            );

            RetailerOffer meeshoOffer = offer(
                    slimTrousers,
                    "Meesho",
                    "[DEMO DATA] Men Slim Fit Stretch Chino Trousers Pack of 1",
                    1149.0,
                    true,
                    "https://www.meesho.com/search?q=men+slim+fit+trousers"
            );

            RetailerOffer ajioOffer = offer(
                    slimTrousers,
                    "Ajio",
                    "[DEMO DATA] Slim Fit Flat-Front Chino Trousers",
                    1349.0,
                    true,
                    "https://www.ajio.com/search/?text=slim%20fit%20chino%20trousers"
            );

            slimTrousers.setOffers(List.of(
                    flipkartOffer,
                    amazonOffer,
                    meeshoOffer,
                    ajioOffer
            ));

            // PRODUCT 2: Allen Solly Formal Trousers
            Product formalTrousers = new Product();
            formalTrousers.setBrand("Allen Solly");
            formalTrousers.setModel("AS-FORMAL-04");
            formalTrousers.setProductName(
                    "[DEMO DATA] Men Regular Fit Formal Trousers");
            formalTrousers.setCategory("Trousers");
            formalTrousers.setSpecifications(
                    "Poly-Viscose Blend, Wrinkle Resistant, Pleated Front");
            formalTrousers.setImageUrl(
                    "https://placehold.co/600x400?text=Formal+Trousers+(Demo)");
            formalTrousers.setRating(4.1);

            RetailerOffer flipkartFormal = offer(
                    formalTrousers,
                    "Flipkart",
                    "[DEMO DATA] Allen Solly Men Regular Fit Formal Trousers - Charcoal",
                    1199.0,
                    true,
                    "https://www.flipkart.com/search?q=formal+trousers+men"
            );

            RetailerOffer amazonFormal = offer(
                    formalTrousers,
                    "Amazon",
                    "[DEMO DATA] Allen Solly Regular Fit Office Trousers",
                    1249.0,
                    true,
                    "https://www.amazon.in/s?k=formal+trousers+men"
            );

            formalTrousers.setOffers(List.of(
                    flipkartFormal,
                    amazonFormal
            ));

            productRepository.saveAll(
                    List.of(slimTrousers, formalTrousers)
            );
        };
    }

    private RetailerOffer offer(
            Product product,
            String retailer,
            String title,
            Double price,
            Boolean available,
            String url) {

        RetailerOffer offer = new RetailerOffer();

        offer.setProduct(product);
        offer.setRetailerName(retailer);
        offer.setRetailerProductTitle(title);

        // Demo metadata inherited from the master product.
        // These values are not independently verified retailer data.
        offer.setRetailerBrand(product.getBrand());
        offer.setRetailerModel(product.getModel());
        offer.setRetailerCategory(product.getCategory());

        // Actual retailer-specific specifications are not available yet.
        offer.setRetailerSpecifications(null);

        // Variant information is intentionally marked unverified.
        offer.setVariantAttributes(
                "DEMO: color and size not verified"
        );

        offer.setPrice(price);
        offer.setAvailability(available);
        offer.setProductUrl(url);

        return offer;
    }
}
