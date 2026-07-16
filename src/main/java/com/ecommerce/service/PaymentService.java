package com.ecommerce.service;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;

@Service
public class PaymentService {

    public boolean processPayment(BigDecimal amount) {
        System.out.println("=================================");
        System.out.println("PROCESSING PAYMENT");
        System.out.println("Amount: $" + amount);
        System.out.println("=================================");

        try {
            // Simulate payment processing time
            Thread.sleep(1500);

            // Simulate successful payment (90% success rate)
            boolean success = Math.random() < 0.9;

            if (success) {
                System.out.println("✅ Payment Successful!");
                System.out.println("Transaction ID: TXN-" + System.currentTimeMillis());
            } else {
                System.out.println("❌ Payment Failed!");
            }

            return success;
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return false;
        }
    }

    public boolean refundPayment(Long orderId, BigDecimal amount) {
        System.out.println("Processing refund for Order #" + orderId);
        System.out.println("Refund Amount: $" + amount);
        return true;
    }
}