
package com.pricewise.backend.repository;

import com.pricewise.backend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Get all reviews belonging to a particular product
    List<Review> findByProductId(Long productId);

    // Get reviews ordered by newest first
    List<Review> findByProductIdOrderByCreatedAtDesc(Long productId);

    // Calculate average rating for a product
    Double findAverageRatingByProductId(Long productId);

    // Count total reviews for a product
    long countByProductId(Long productId);
}
