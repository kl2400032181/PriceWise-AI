package com.pricewise.backend.repository;

import com.pricewise.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    @Query("SELECT DISTINCT p FROM Product p LEFT JOIN p.offers o " +
           "WHERE LOWER(p.productName) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(p.category) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(p.specifications) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(o.retailerProductTitle) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Product> searchProducts(@Param("q") String query);
}