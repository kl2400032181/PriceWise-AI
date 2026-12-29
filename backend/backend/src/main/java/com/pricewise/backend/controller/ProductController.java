
package com.pricewise.backend.controller;

import com.pricewise.backend.dto.ProductComparisonResponse;
import com.pricewise.backend.dto.ProductMatchResult;
import com.pricewise.backend.entity.Product;
import com.pricewise.backend.service.ProductService;
import com.pricewise.backend.service.ComparisonService;
import com.pricewise.backend.matching.ProductMatchingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    private final ProductService productService;
    private final ComparisonService comparisonService;
    private final ProductMatchingService matchingService;

    public ProductController(
            ProductService productService,
            ComparisonService comparisonService,
            ProductMatchingService matchingService) {

        this.productService = productService;
        this.comparisonService = comparisonService;
        this.matchingService = matchingService;
    }

    // Get all products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Search products
    @GetMapping("/search")
    public List<Product> searchProducts(
            @RequestParam(required = false) String q) {

        return productService.searchProducts(q);
    }

    // Get product by ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(
            @PathVariable Long id) {

        try {
            Product product = productService.getProductById(id);
            return ResponseEntity.ok(product);

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }

    // Compare retailer prices
    @GetMapping("/{id}/compare")
    public ResponseEntity<ProductComparisonResponse> compareProductPrices(
            @PathVariable Long id) {

        try {
            Product product = productService.getProductById(id);

            var offers = comparisonService.getOffersForProduct(id);

            var lowestOffer = comparisonService
                    .getLowestAvailableOffer(id)
                    .orElse(null);

            ProductComparisonResponse response =
                    new ProductComparisonResponse(
                            product,
                            offers,
                            lowestOffer
                    );

            return ResponseEntity.ok(response);

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }

    // Find possible matches for a master product
    @GetMapping("/{id}/matches")
    public ResponseEntity<List<ProductMatchResult>> findProductMatches(
            @PathVariable Long id) {

        try {
            List<ProductMatchResult> matches =
                    matchingService.findMatches(id);

            return ResponseEntity.ok(matches);

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }
}
