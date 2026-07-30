    # 🛍️ E-Shop – Full Stack E-Commerce Application

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.1-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![MySQL](https://img.shields.io/badge/MySQL-8-orange)
![JWT](https://img.shields.io/badge/Auth-JWT-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, pastel‑themed e‑commerce web application built with **Spring Boot** (Java) and **React**. It supports product browsing, cart management, simulated payments, order placement, and a full‑fledged admin dashboard.

---

## 📸 Screenshots

| Homepage | Cart | Admin Dashboard |
|----------|------|-----------------|
| ![Homepage](screenshots/homepage.png) | ![Cart](screenshots/cart.png) | ![Admin](screenshots/admin.png) |

> Add your own screenshots in the `screenshots/` folder and update the links.

---

## ✨ Features

### 🛒 Customer Features
- Browse products from FakeStore API + admin‑added products
- Search, filter by category, sort by name/price
- Add to cart, update quantity, remove items
- Simulated payment gateway
- Order placement with confirmation page
- User registration and JWT login

### 👑 Admin Features
- Dashboard with stats: total products, orders, users, revenue
- Order management (update status: Pending → Delivered)
- Product management (Add, Edit, Delete)
- Secure admin routes (only admins can access)

### 🔐 Security
- JWT authentication (24‑hour token)
- BCrypt password encryption
- Role‑based authorization (USER / ADMIN)
- CORS configured for frontend

---

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, React Router, Bootstrap 5, Axios |
| Backend     | Java 21, Spring Boot 3.4, Spring Security, JPA/Hibernate |
| Database    | MySQL 8 (local) / Free MySQL cloud  |
| Build       | Maven (backend), npm (frontend)     |
| Deployment  | Docker, Render (backend), Vercel (frontend) |

---

## 🚀 Getting Started

### Prerequisites
- Java 21
- Node.js & npm
- MySQL 8
- Git

### Backend Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/ShreeBhumikha/ecommerce-app.git
   cd ecommerce-app