import React, { useState } from 'react';
import { Container, Card, Form, Button, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';

function CheckoutPage() {
    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        shippingAddress: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await orderService.placeOrder(formData);
            sessionStorage.setItem('lastOrderId', response.data.id);
            navigate('/confirmation');
        } catch (error) {
            alert(error.response?.data?.error || 'Order failed. Please try again.');
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    return (
        <Container className="my-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <h2 className="mb-4">💳 Checkout</h2>
                    <Card>
                        <Card.Body>
                            {loading ? (
                                <div className="text-center py-5">
                                    <Spinner animation="border" variant="primary" />
                                    <p className="mt-3">Processing your payment...</p>
                                </div>
                            ) : (
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Full Name *</Form.Label>
                                        <Form.Control
                                            type="text"
                                            id="customerName"
                                            value={formData.customerName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Email Address *</Form.Label>
                                        <Form.Control
                                            type="email"
                                            id="customerEmail"
                                            value={formData.customerEmail}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Shipping Address *</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={3}
                                            id="shippingAddress"
                                            value={formData.shippingAddress}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Payment Method</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value="Simulated Payment"
                                            disabled
                                        />
                                        <Form.Text className="text-muted">
                                            Payment is simulated for demo purposes
                                        </Form.Text>
                                    </Form.Group>

                                    <div className="d-grid gap-2">
                                        <Button variant="success" type="submit" size="lg">
                                            🔒 Place Order
                                        </Button>
                                        <Button variant="outline-secondary" onClick={() => navigate('/cart')}>
                                            ← Back to Cart
                                        </Button>
                                    </div>
                                </Form>
                            )}
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </Container>
    );
}

export default CheckoutPage;