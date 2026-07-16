import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Badge, Container, Button } from 'react-bootstrap';
import { cartService } from '../services/api';

function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        updateCartCount();
        const userData = localStorage.getItem('user');
        if (userData) setUser(JSON.parse(userData));
    }, []);

    const updateCartCount = async () => {
        try {
            const response = await cartService.getCart();
            const count = response.data.reduce((total, item) => total + item.quantity, 0);
            setCartCount(count);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    window.updateCartCount = updateCartCount;

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    return (
        <BsNavbar expand="lg" sticky="top" className="navbar-pastel">
            <Container>
                <BsNavbar.Brand as={Link} to="/">
                    🍬 E‑Shop
                </BsNavbar.Brand>
                <Nav className="ms-auto align-items-center">
                    <Nav.Link as={Link} to="/cart" className="position-relative me-3">
                        🛒 Cart
                        {cartCount > 0 && (
                            <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle rounded-pill">
                                {cartCount}
                            </Badge>
                        )}
                    </Nav.Link>
                    {user ? (
                        <>
                            <span className="me-3" style={{ color: '#6B5B7B', fontWeight: 600 }}>
                                👤 {user.fullName || user.username}
                            </span>
                            {user.role === 'ADMIN' && (
                                <Button
                                    className="btn-pastel-warning me-2"
                                    size="sm"
                                    onClick={() => navigate('/admin')}
                                >
                                    ⚙️ Admin
                                </Button>
                            )}
                            <Button
                                className="btn-pastel-primary"
                                size="sm"
                                onClick={handleLogout}
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                className="btn-pastel-primary me-2"
                                size="sm"
                                onClick={() => navigate('/login')}
                            >
                                Login
                            </Button>
                            <Button
                                className="btn-pastel-success"
                                size="sm"
                                onClick={() => navigate('/signup')}
                            >
                                Sign Up
                            </Button>
                        </>
                    )}
                </Nav>
            </Container>
        </BsNavbar>
    );
}

export default Navbar;