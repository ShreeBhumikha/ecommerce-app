import React, { useEffect, useState } from 'react';
import { Container, Card, Badge, ListGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { orderService } from '../services/api';

function ConfirmationPage() {
    const [order, setOrder] = useState(null);
    const orderId = sessionStorage.getItem('lastOrderId');

    useEffect(() => {
        if (orderId) {
            loadOrder();
        }
    }, [orderId]);

    const loadOrder = async () => {
        try {
            const response = await orderService.getOrder(orderId);
            setOrder(response.data);
        } catch (error) {
            console.error('Error loading order:', error);
        }
    };

    if (!orderId) {
        return (
            <Container className="text-center py-5">
                <h2>No order found</h2>
                <Link to="/" className="btn btn-primary">Go to Shop</Link>
            </Container>
        );
    }

    if (!order) {
        return (
            <Container className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </Container>
        );
    }

    const isSuccess = order.paymentStatus === 'PAID';

    return (
        <Container className="my-5">
            <div className="row justify-content-center">
                <div className="col-md-8 text-center">
                    <div className="mb-4" style={{ fontSize: '5rem' }}>
                        {isSuccess ? '✅' : '❌'}
                    </div>

                    <h2>{isSuccess ? 'Order Confirmed!' : 'Payment Failed'}</h2>
                    <p className="lead">
                        {isSuccess ? 'Thank you for your purchase!' : 'Please try again'}
                    </p>

                    <Card className="text-start mt-4">
                        <Card.Body>
                            <h5>Order Details</h5>
                            <hr />
                            <p><strong>Order ID:</strong> #{order.id}</p>
                            <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
                            <p><strong>Status:</strong>
                                <Badge bg={isSuccess ? 'success' : 'danger'} className="ms-2">
                                    {order.orderStatus}
                                </Badge>
                            </p>
                            <p><strong>Payment:</strong>
                                <Badge bg={isSuccess ? 'success' : 'danger'} className="ms-2">
                                    {order.paymentStatus}
                                </Badge>
                            </p>
                            <p><strong>Name:</strong> {order.customerName}</p>
                            <p><strong>Email:</strong> {order.customerEmail}</p>
                            <p><strong>Address:</strong> {order.shippingAddress}</p>

                            <h6 className="mt-4">Items:</h6>
                            <ListGroup>
                                {order.orderItems.map(item => (
                                    <ListGroup.Item key={item.id} className="d-flex justify-content-between">
                                        <span>{item.product.name} x {item.quantity}</span>
                                        <span>₹{item.subtotal?.toFixed(2)}</span>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>

                            <div className="text-end mt-3">
                                <h4>Total: <span className="text-primary">₹{order.totalAmount?.toFixed(2)}</span></h4>
                            </div>
                        </Card.Body>
                    </Card>

                    <Link to="/" className="btn btn-primary btn-lg mt-4">
                        🏠 Continue Shopping
                    </Link>
                </div>
            </div>
        </Container>
    );
}

export default ConfirmationPage;