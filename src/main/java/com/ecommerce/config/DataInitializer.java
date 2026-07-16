package com.ecommerce.config;

import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            // Add sample products
            Product product1 = new Product(
                    "Smartphone X Pro",
                    "Latest smartphone with 108MP camera, 5G support, and 5000mAh battery",
                    new BigDecimal("699.99"),
                    50,
                    "Electronics",
                    "https://example.com/smartphone.jpg"
            );

            Product product2 = new Product(
                    "Laptop Ultra",
                    "Powerful laptop with 16GB RAM, 512GB SSD, and 15.6\" display",
                    new BigDecimal("1299.99"),
                    30,
                    "Electronics",
                    "https://example.com/laptop.jpg"
            );

            Product product3 = new Product(
                    "Wireless Headphones Pro",
                    "Premium wireless headphones with ANC and 30hr battery life",
                    new BigDecimal("199.99"),
                    100,
                    "Accessories",
                    "https://example.com/headphones.jpg"
            );

            Product product4 = new Product(
                    "Smart Watch Elite",
                    "Fitness tracker with heart rate monitor and GPS",
                    new BigDecimal("249.99"),
                    75,
                    "Accessories",
                    "https://example.com/smartwatch.jpg"
            );

            Product product5 = new Product(
                    "Gaming Mouse RGB",
                    "High-precision gaming mouse with customizable RGB lighting",
                    new BigDecimal("79.99"),
                    200,
                    "Gaming",
                    "https://example.com/mouse.jpg"
            );

            productRepository.save(product1);
            productRepository.save(product2);
            productRepository.save(product3);
            productRepository.save(product4);
            productRepository.save(product5);

            System.out.println("=================================");
            System.out.println("✅ Sample products added successfully!");
            System.out.println("=================================");
        }
    }
}