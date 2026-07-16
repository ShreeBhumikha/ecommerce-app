import React, { useEffect, useState, useCallback } from 'react';
import {
    Container, Row, Col, Card, Table, Button, Badge, Alert,
    Spinner, Modal, Form,
} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { productService } from '../services/api';

const API_URL = 'http://localhost:8085/api/admin';
const PRODUCTS_API = 'http://localhost:8085/api/products';

// Inline placeholder for image fallback
const PLACEHOLDER_SVG = 'data:image/svg+xml,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
  <rect width="300" height="200" fill="#FFD1DC"/>
  <text x="150" y="110" text-anchor="middle" fill="#6B5B7B" font-size="18" font-family="Arial">No Image</text>
</svg>`);

function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const navigate = useNavigate();

    const getAuthHeaders = useCallback(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setError('No token found. Please login again.');
            setTimeout(() => navigate('/login'), 2000);
            return {};
        }
        return {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        };
    }, [navigate]);

    const loadStats = useCallback(async () => {
        try {
            const response = await axios.get(`${API_URL}/stats`, getAuthHeaders());
            setStats(response.data);
            setError('');
        } catch (err) {
            console.error('Stats error:', err.response?.status);
            if (err.response?.status === 403) {
                setError('Session expired. Please login again.');
                setTimeout(() => navigate('/login'), 3000);
            } else {
                setError('Failed to load stats.');
            }
        }
    }, [getAuthHeaders, navigate]);

    const loadOrders = useCallback(async () => {
        try {
            const response = await axios.get(`${API_URL}/orders`, getAuthHeaders());
            setOrders(response.data);
        } catch (err) {
            console.error('Orders error:', err);
        }
    }, [getAuthHeaders]);

    const loadProducts = useCallback(async () => {
        try {
            const data = await productService.getLocalProducts();
            setProducts(data);
        } catch (err) {
            console.error('Products error:', err);
        }
    }, []);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        if (!userData.role || userData.role !== 'ADMIN') {
            setError('Access denied. Admin only!');
            setTimeout(() => navigate('/login'), 2000);
            setLoading(false);
            return;
        }
        Promise.all([loadStats(), loadOrders(), loadProducts()]).finally(() =>
            setLoading(false)
        );
    }, [loadStats, loadOrders, loadProducts, navigate]);

    const updateOrderStatus = async (orderId, status) => {
        try {
            await axios.put(
                `${API_URL}/orders/${orderId}/status?status=${status}`,
                {},
                getAuthHeaders()
            );
            loadOrders();
        } catch (err) {
            alert('Failed to update order status');
        }
    };

    const handleDeleteProduct = async (productId) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await axios.delete(`${PRODUCTS_API}/${productId}`, getAuthHeaders());
            loadProducts();
            loadStats();
        } catch (err) {
            alert('Delete failed');
        }
    };

    const handleSaveProduct = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const productData = {
            name: formData.get('name'),
            description: formData.get('description'),
            price: parseFloat(formData.get('price')),
            stockQuantity: parseInt(formData.get('stockQuantity')),
            category: formData.get('category'),
            imageUrl:
                formData.get('imageUrl') || 'https://via.placeholder.com/200',
        };

        try {
            if (editingProduct) {
                await axios.put(
                    `${PRODUCTS_API}/${editingProduct.id}`,
                    productData,
                    getAuthHeaders()
                );
            } else {
                await axios.post(PRODUCTS_API, productData, getAuthHeaders());
            }
            setShowProductModal(false);
            setEditingProduct(null);
            loadProducts();
            loadStats();
        } catch (err) {
            alert('Save failed: ' + (err.response?.data?.message || err.message));
        }
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setShowProductModal(true);
    };

    const openAddModal = () => {
        setEditingProduct(null);
        setShowProductModal(true);
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Loading admin panel...</p>
            </Container>
        );
    }

    return (
        <Container fluid className="py-4">
            {error && (
                <Alert variant="danger" dismissible onClose={() => setError('')}>
                    {error}
                </Alert>
            )}
            <Row>
                {/* Sidebar */}
                <Col md={3}>
                    <Card
                        className="mb-4 shadow-sm"
                        style={{
                            border: '1px solid #FFD1DC',
                            borderRadius: '20px',
                            overflow: 'hidden',
                        }}
                    >
                        <Card.Header
                            style={{
                                background: 'linear-gradient(135deg, #FFD1DC, #FFDAC1)',
                                borderBottom: 'none',
                            }}
                        >
                            <h5
                                className="mb-0 fw-bold"
                                style={{ color: '#6B5B7B' }}
                            >
                                Admin Panel
                            </h5>
                        </Card.Header>
                        <Card.Body className="bg-white">
                            <div className="d-grid gap-2">
                                <Button
                                    className={
                                        activeTab === 'dashboard'
                                            ? 'btn-pastel-primary'
                                            : 'btn-outline-pastel'
                                    }
                                    onClick={() => setActiveTab('dashboard')}
                                >
                                    Dashboard
                                </Button>
                                <Button
                                    className={
                                        activeTab === 'orders'
                                            ? 'btn-pastel-primary'
                                            : 'btn-outline-pastel'
                                    }
                                    onClick={() => setActiveTab('orders')}
                                >
                                    Orders ({orders.length})
                                </Button>
                                <Button
                                    className={
                                        activeTab === 'products'
                                            ? 'btn-pastel-primary'
                                            : 'btn-outline-pastel'
                                    }
                                    onClick={() => setActiveTab('products')}
                                >
                                    Products ({products.length})
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Main Content */}
                <Col md={9}>
                    {activeTab === 'dashboard' && (
                        <>
                            <h3 className="mb-4" style={{ color: '#6B5B7B' }}>
                                Dashboard Overview
                            </h3>
                            {stats ? (
                                <Row>
                                    <Col md={3} className="mb-3">
                                        <Card
                                            className="h-100 shadow-sm border-0"
                                            style={{ backgroundColor: '#C7CEEA' }}
                                        >
                                            <Card.Body className="text-center text-white">
                                                <h1>{stats.totalProducts}</h1>
                                                <h6>Products</h6>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={3} className="mb-3">
                                        <Card
                                            className="h-100 shadow-sm border-0"
                                            style={{ backgroundColor: '#B5EAD7' }}
                                        >
                                            <Card.Body className="text-center text-dark">
                                                <h1>{stats.totalOrders}</h1>
                                                <h6>Orders</h6>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={3} className="mb-3">
                                        <Card
                                            className="h-100 shadow-sm border-0"
                                            style={{ backgroundColor: '#FFDAC1' }}
                                        >
                                            <Card.Body className="text-center text-dark">
                                                <h1>{stats.totalUsers}</h1>
                                                <h6>Users</h6>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={3} className="mb-3">
                                        <Card
                                            className="h-100 shadow-sm border-0"
                                            style={{ backgroundColor: '#FFD1DC' }}
                                        >
                                            <Card.Body className="text-center text-dark">
                                                <h1>
                                                    &#8377;
                                                    {Number(stats.totalRevenue || 0).toFixed(0)}
                                                </h1>
                                                <h6>Revenue</h6>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            ) : (
                                <Alert variant="warning">
                                    Stats not available. {error || 'Check backend connection.'}
                                </Alert>
                            )}
                        </>
                    )}

                    {activeTab === 'orders' && (
                        <>
                            <h3 className="mb-4" style={{ color: '#6B5B7B' }}>
                                All Orders
                            </h3>
                            {orders.length === 0 ? (
                                <Alert variant="info">No orders yet.</Alert>
                            ) : (
                                <Table
                                    striped
                                    bordered
                                    hover
                                    responsive
                                    className="shadow-sm"
                                    style={{ borderRadius: '15px' }}
                                >
                                    <thead
                                        style={{
                                            backgroundColor: '#FFD1DC',
                                            color: '#6B5B7B',
                                        }}
                                    >
                                    <tr>
                                        <th>ID</th>
                                        <th>Customer</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Action</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>{order.customerName}</td>
                                            <td>&#8377;{order.totalAmount?.toFixed(2)}</td>
                                            <td>
                                                <Badge
                                                    bg={
                                                        order.orderStatus === 'DELIVERED'
                                                            ? 'success'
                                                            : 'warning'
                                                    }
                                                >
                                                    {order.orderStatus}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Badge
                                                    bg={
                                                        order.paymentStatus === 'PAID'
                                                            ? 'success'
                                                            : 'danger'
                                                    }
                                                >
                                                    {order.paymentStatus}
                                                </Badge>
                                            </td>
                                            <td>
                                                <select
                                                    value={order.orderStatus}
                                                    onChange={(e) =>
                                                        updateOrderStatus(
                                                            order.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="form-select form-select-sm"
                                                >
                                                    <option>PENDING</option>
                                                    <option>CONFIRMED</option>
                                                    <option>SHIPPED</option>
                                                    <option>DELIVERED</option>
                                                    <option>CANCELLED</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </Table>
                            )}
                        </>
                    )}

                    {activeTab === 'products' && (
                        <>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h3 style={{ color: '#6B5B7B' }}>Product Management</h3>
                                <Button className="btn-pastel-success" onClick={openAddModal}>
                                    + Add Product
                                </Button>
                            </div>
                            <Table
                                striped
                                bordered
                                hover
                                responsive
                                className="shadow-sm"
                                style={{ borderRadius: '15px' }}
                            >
                                <thead
                                    style={{
                                        backgroundColor: '#FFD1DC',
                                        color: '#6B5B7B',
                                    }}
                                >
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Category</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td>{product.id}</td>
                                        <td>
                                            <img
                                                src={product.imageUrl || PLACEHOLDER_SVG}
                                                alt=""
                                                style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    objectFit: 'cover',
                                                    borderRadius: '8px',
                                                }}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = PLACEHOLDER_SVG;
                                                }}
                                            />
                                        </td>
                                        <td>{product.name}</td>
                                        <td>&#8377;{product.price}</td>
                                        <td>{product.stockQuantity}</td>
                                        <td>
                                            <Badge bg="info">{product.category}</Badge>
                                        </td>
                                        <td>
                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                className="me-1"
                                                onClick={() => openEditModal(product)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() =>
                                                    handleDeleteProduct(product.id)
                                                }
                                            >
                                                Del
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </Table>
                        </>
                    )}
                </Col>
            </Row>

            {/* Product Modal – pastel styled */}
            <Modal
                show={showProductModal}
                onHide={() => setShowProductModal(false)}
                size="lg"
                centered
            >
                <Form onSubmit={handleSaveProduct}>
                    <Modal.Header
                        closeButton
                        style={{
                            background: 'linear-gradient(135deg, #FFD1DC, #FFDAC1)',
                            borderBottom: 'none',
                        }}
                    >
                        <Modal.Title style={{ color: '#6B5B7B', fontWeight: 700 }}>
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body style={{ backgroundColor: '#FFF5F5' }}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        name="name"
                                        defaultValue={editingProduct?.name || ''}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Price (&#8377;)</Form.Label>
                                    <Form.Control
                                        name="price"
                                        type="number"
                                        step="0.01"
                                        defaultValue={editingProduct?.price || ''}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Stock</Form.Label>
                                    <Form.Control
                                        name="stockQuantity"
                                        type="number"
                                        defaultValue={editingProduct?.stockQuantity || ''}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                name="description"
                                defaultValue={editingProduct?.description || ''}
                            />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select
                                        name="category"
                                        defaultValue={editingProduct?.category || ''}
                                    >
                                        <option value="">Select</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Accessories">Accessories</option>
                                        <option value="Gaming">Gaming</option>
                                        <option value="Clothing">Clothing</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Image URL</Form.Label>
                                    <Form.Control
                                        name="imageUrl"
                                        defaultValue={editingProduct?.imageUrl || ''}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer style={{ backgroundColor: '#FFF5F5', borderTop: 'none' }}>
                        <Button
                            variant="light"
                            className="rounded-pill"
                            onClick={() => setShowProductModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button className="btn-pastel-primary rounded-pill" type="submit">
                            {editingProduct ? 'Update' : 'Create'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
}

export default AdminDashboard;