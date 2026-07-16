package com.ecommerce.controller;

import com.ecommerce.dto.CartRequestDTO;
import com.ecommerce.model.CartItem;
import com.ecommerce.service.CartService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping("/{sessionId}")
    public ResponseEntity<List<CartItem>> getCartItems(@PathVariable String sessionId) {
        return ResponseEntity.ok(cartService.getCartItems(sessionId));
    }

    @PostMapping("/{sessionId}/add")
    public ResponseEntity<CartItem> addToCart(@PathVariable String sessionId,
                                              @Valid @RequestBody CartRequestDTO cartRequest) {
        return ResponseEntity.ok(cartService.addToCart(sessionId, cartRequest));
    }

    @PutMapping("/{sessionId}/items/{cartItemId}")
    public ResponseEntity<CartItem> updateCartItem(@PathVariable String sessionId,
                                                   @PathVariable Long cartItemId,
                                                   @RequestParam Integer quantity) {
        return ResponseEntity.ok(cartService.updateCartItemQuantity(cartItemId, quantity));
    }

    @DeleteMapping("/{sessionId}/items/{cartItemId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable String sessionId,
                                               @PathVariable Long cartItemId) {
        cartService.removeFromCart(cartItemId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{sessionId}/total")
    public ResponseEntity<Map<String, BigDecimal>> getCartTotal(@PathVariable String sessionId) {
        BigDecimal total = cartService.getCartTotal(sessionId);
        Map<String, BigDecimal> response = new HashMap<>();
        response.put("total", total);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{sessionId}/clear")
    public ResponseEntity<Void> clearCart(@PathVariable String sessionId) {
        cartService.clearCart(sessionId);
        return ResponseEntity.noContent().build();
    }
}