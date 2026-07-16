import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const PLACEHOLDER_SVG = 'data:image/svg+xml,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
  <rect width="300" height="200" fill="#FFD1DC"/>
  <text x="150" y="110" text-anchor="middle" fill="#6B5B7B" font-size="18" font-family="Arial">🌸</text>
</svg>`);

function ProductCard({ product, onAddToCart }) {
    const imageSrc = product.imageUrl && product.imageUrl.trim() !== ''
        ? product.imageUrl
        : PLACEHOLDER_SVG;

    return (
        <Card className="product-card h-100 shadow-sm border-0">
            <div style={{
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px',
                backgroundColor: '#FFF5F5'
            }}>
                <Card.Img
                    variant="top"
                    src={imageSrc}
                    style={{ maxHeight: '180px', maxWidth: '100%', objectFit: 'contain' }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACEHOLDER_SVG;
                    }}
                />
            </div>
            <Card.Body className="text-center">
                <Card.Title className="fw-bold" style={{ color: '#6B5B7B' }}>
                    {product.name}
                </Card.Title>
                <Badge bg="light" className="text-muted mb-2 text-capitalize">
                    {product.category}
                </Badge>
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0" style={{ color: '#C7CEEA' }}>₹{product.price}</h5>
                    <div className="text-warning">
                        {'★'.repeat(Math.floor(Math.random() * 2) + 3)}
                        {'☆'.repeat(Math.floor(Math.random() * 2))}
                    </div>
                </div>
                <p className={`small ${product.stockQuantity > 10 ? 'text-success' : 'text-danger'}`}>
                    {product.stockQuantity > 10 ? '💚 In Stock' : `💔 Only ${product.stockQuantity} left`}
                </p>
                <Button
                    className="btn-pastel-primary w-100"
                    onClick={() => onAddToCart(product.id)}
                >
                    🌸 Add to Cart
                </Button>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;