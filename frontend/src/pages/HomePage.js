import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Button, Badge, Spinner, Pagination } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { productService, cartService } from '../services/api';

function HomePage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        loadProducts();
    }, [selectedCategory, currentPage, sortBy]);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const response = await productService.getFiltered({
                keyword,
                category: selectedCategory,
                page: currentPage,
                size: 12,
                sortBy,
                sortDir: 'asc',
            });
            setProducts(response.data.products);
            setCategories(response.data.categories || []);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setCurrentPage(0);
        loadProducts();
    };

    const handleAddToCart = async (productId) => {
        try {
            await cartService.addToCart(productId);
            setToastMessage('Added to cart');
            setShowToast(true);
            window.updateCartCount?.();
        } catch (error) {
            setToastMessage('Could not add to cart');
            setShowToast(true);
        }
    };

    const handleCategoryFilter = (category) => {
        setSelectedCategory(category);
        setCurrentPage(0);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSortChange = (e) => {
        setSortBy(e.target.value);
        setCurrentPage(0);
    };

    return (
        <>
            {/* Pastel Hero */}
            <div
                className="py-5"
                style={{
                    background: 'linear-gradient(135deg, #FFD1DC 0%, #B5EAD7 100%)',
                }}
            >
                <Container className="text-center">
                    <h1 className="display-4 fw-bold" style={{ color: '#6B5B7B' }}>
                        E-Shop
                    </h1>
                    <p className="lead" style={{ color: '#4A3F5C' }}>
                        Discover sweet deals with a fresh pastel vibe
                    </p>
                    <Form onSubmit={handleSearch} className="mt-4 d-flex justify-content-center">
                        <InputGroup style={{ maxWidth: '500px' }}>
                            <Form.Control
                                placeholder="Search products..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                className="rounded-pill"
                            />
                            <Button
                                type="submit"
                                className="btn-pastel-primary rounded-pill ms-2"
                            >
                                Search
                            </Button>
                        </InputGroup>
                    </Form>
                </Container>
            </div>

            <Container className="mt-4">
                <Row>
                    {/* Filter Sidebar */}
                    <Col md={3}>
                        <div
                            className="bg-white p-3 rounded-4 shadow-sm mb-4"
                            style={{ border: '1px solid #FFD1DC' }}
                        >
                            <h5 className="fw-bold" style={{ color: '#6B5B7B' }}>
                                Filter by Category
                            </h5>
                            <div className="d-grid gap-2">
                                <Button
                                    variant={selectedCategory === '' ? 'primary' : 'light'}
                                    className={`rounded-pill text-start ${
                                        selectedCategory === '' ? 'btn-pastel-primary' : ''
                                    }`}
                                    onClick={() => handleCategoryFilter('')}
                                >
                                    All
                                </Button>
                                {categories.map((cat) => (
                                    <Button
                                        key={cat}
                                        variant={
                                            selectedCategory === cat
                                                ? 'primary'
                                                : 'light'
                                        }
                                        className={`rounded-pill text-start ${
                                            selectedCategory === cat ? 'btn-pastel-primary' : ''
                                        }`}
                                        onClick={() => handleCategoryFilter(cat)}
                                    >
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                            <hr />
                            <h6 className="fw-bold" style={{ color: '#6B5B7B' }}>
                                Sort By
                            </h6>
                            <Form.Select
                                size="sm"
                                value={sortBy}
                                onChange={handleSortChange}
                                className="rounded-pill"
                            >
                                <option value="name">Name (A-Z)</option>
                                <option value="price">Price (Low to High)</option>
                            </Form.Select>
                        </div>
                    </Col>

                    {/* Product Grid */}
                    <Col md={9}>
                        {loading ? (
                            <div className="text-center py-5">
                                <Spinner animation="border" variant="primary" />
                                <p className="mt-2">Loading products...</p>
                            </div>
                        ) : (
                            <>
                                <Row>
                                    {products.map((product) => (
                                        <Col
                                            key={product.id}
                                            md={4}
                                            lg={4}
                                            className="mb-4"
                                        >
                                            <ProductCard
                                                product={product}
                                                onAddToCart={handleAddToCart}
                                            />
                                        </Col>
                                    ))}
                                </Row>

                                {totalPages > 1 && (
                                    <div className="d-flex justify-content-center mt-4">
                                        <Pagination>
                                            <Pagination.Prev
                                                disabled={currentPage === 0}
                                                onClick={() =>
                                                    handlePageChange(currentPage - 1)
                                                }
                                            />
                                            {[...Array(totalPages)].map((_, idx) => (
                                                <Pagination.Item
                                                    key={idx}
                                                    active={idx === currentPage}
                                                    onClick={() => handlePageChange(idx)}
                                                >
                                                    {idx + 1}
                                                </Pagination.Item>
                                            ))}
                                            <Pagination.Next
                                                disabled={
                                                    currentPage === totalPages - 1
                                                }
                                                onClick={() =>
                                                    handlePageChange(currentPage + 1)
                                                }
                                            />
                                        </Pagination>
                                    </div>
                                )}
                            </>
                        )}
                    </Col>
                </Row>
            </Container>

            <Toast
                show={showToast}
                message={toastMessage}
                onClose={() => setShowToast(false)}
            />
        </>
    );
}

export default HomePage;