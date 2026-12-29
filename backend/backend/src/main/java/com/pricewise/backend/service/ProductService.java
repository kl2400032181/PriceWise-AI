
package com.pricewise.backend.service;

import com.pricewise.backend.entity.Product;
import com.pricewise.backend.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> searchProducts(String query) {

        if (query == null || query.isBlank()) {
            return getAllProducts();
        }

        return productRepository.searchProducts(query.trim());
    }

    public Product getProductById(Long id) {

        return productRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found with ID: " + id)
                );
    }
}
