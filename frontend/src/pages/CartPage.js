import React, { useEffect, useState } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { cartService } from '../services/api';

function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        try {
            const response = await cartService.getCart();
            setCartItems(response.data);
            calculateTotal(response.data);
        } catch (error) {
            console.error('Error loading cart:', error);
        }
    };

    const calculateTotal = (items) => {
        const sum = items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
        setTotal(sum);
    };

    const handleUpdateQuantity = async (cartItemId, newQuantity) => {
        if (newQuantity < 1) {
            handleRemove(cartItemId);
            return;
        }
        try {
            await cartService.updateQuantity(cartItemId, newQuantity);
            loadCart();
            window.updateCartCount?.();
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const handleRemove = async (cartItemId) => {
        if (!window.confirm('Remove this item?')) return;
        try {
            await cartService.removeItem(cartItemId);
            loadCart();
            window.updateCartCount?.();
        } catch (error) {
            console.error('Error removing item:', error);
        }
    };

    if (cartItems.length === 0) {
        return (
            <Container className="text-center py-5">
                <div style={{ fontSize: '4rem' }}>🛒</div>
                <h3>Your cart is empty</h3>
                <Link to="/" className="btn btn-primary mt-3">Start Shopping</Link>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <h2 className="mb-4">🛒 Shopping Cart</h2>
            <Table hover responsive>
                <thead className="table-dark">
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {cartItems.map(item => (
                    <tr key={item.id}>
                        <td>
                            <strong>{item.product.name}</strong>
                            <br />
                            <small className="text-muted">{item.product.category}</small>
                        </td>
                        <td>₹{item.unitPrice}</td>
                        <td>
                            <div className="input-group" style={{ width: '120px' }}>
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                >-</button>
                                <input
                                    type="text"
                                    className="form-control text-center"
                                    value={item.quantity}
                                    readOnly
                                />
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                >+</button>
                            </div>
                        </td>
                        <td><strong>₹{(item.unitPrice * item.quantity).toFixed(2)}</strong></td>
                        <td>
                            <Button variant="danger" size="sm" onClick={() => handleRemove(item.id)}>
                                🗑️
                            </Button>
                        </td>
                    </tr>
                ))}
                </tbody>
                <tfoot>
                <tr className="table-primary">
                    <td colSpan="3" className="text-end"><strong>Total:</strong></td>
                    <td><h5>₹{total.toFixed(2)}</h5></td>
                    <td></td>
                </tr>
                </tfoot>
            </Table>
            <div className="text-end">
                <Button variant="success" size="lg" onClick={() => navigate('/checkout')}>
                    💳 Proceed to Checkout
                </Button>
            </div>
        </Container>
    );
}

export default CartPage;