
# 🛍️ E-Shop – Full Stack E-Commerce Application

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.1-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![MySQL](https://img.shields.io/badge/MySQL-8-orange)
![JWT](https://img.shields.io/badge/Auth-JWT-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, pastel‑themed e‑commerce web application built with **Spring Boot** (Java) and **React**. It supports product browsing, cart management, simulated payments, order placement, and a full‑fledged admin dashboard.

---

## 📸 Screenshots

| Homepage | Cart |
|----------|------|
| ![Homepage](screenshots/Homepage.png) | ![Cart](screenshots/cart.png) |

| Admin Dashboard | Admin Products |
|----------------|----------------|
| ![Admin Dashboard](screenshots/admin_dashboard.png) | ![Admin Products](screenshots/admin_products.png) |

| Order Confirmation 1 | Order Confirmation 2 |
|----------------------|----------------------|
| ![Order Confirm 1](screenshots/orderconfirm-1.png) | ![Order Confirm 2](screenshots/orderconfirm-2.png) |

---

## ✨ Features

### 🛒 Customer Features
- Browse products from FakeStore API + admin‑added products
- Search, filter by category, sort by name/price
- Add to cart (any product – FakeStore items are imported automatically)
- Update quantity, remove items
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
   ```

2. Configure the database:
    - Create a MySQL database named `ecommerce_db`.
    - Update `src/main/resources/application.properties` with your MySQL username and password (or use environment variables).

3. Run the backend:
   ```bash
   ./mvnw spring-boot:run
   ```
   The API will start at `http://localhost:8085`.

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| POST   | /api/auth/signup  | Register new user   |
| POST   | /api/auth/login   | Login & get JWT     |

### Products
| Method | Endpoint                | Description              |
|--------|-------------------------|--------------------------|
| GET    | /api/products           | Get all products         |
| GET    | /api/products/{id}      | Get product by ID        |
| GET    | /api/products/search?keyword= | Search products    |
| GET    | /api/products/filtered  | Filter, sort, paginate   |
| POST   | /api/products/import    | Import product (public)  |
| POST   | /api/products           | Create product (admin)   |
| PUT    | /api/products/{id}      | Update product (admin)   |
| DELETE | /api/products/{id}      | Delete product (admin)   |

### Cart
| Method | Endpoint                              | Description        |
|--------|---------------------------------------|--------------------|
| GET    | /api/cart/{sessionId}                 | View cart          |
| POST   | /api/cart/{sessionId}/add             | Add item to cart   |
| PUT    | /api/cart/{sessionId}/items/{id}      | Update quantity    |
| DELETE | /api/cart/{sessionId}/items/{id}      | Remove item        |
| DELETE | /api/cart/{sessionId}/clear           | Clear cart         |

### Orders
| Method | Endpoint                         | Description             |
|--------|----------------------------------|-------------------------|
| POST   | /api/orders/{sessionId}          | Place order             |
| GET    | /api/orders/{id}                 | Get order by ID         |
| GET    | /api/orders/history?email=       | Order history by email  |

### Admin
| Method | Endpoint                              | Description            |
|--------|---------------------------------------|------------------------|
| GET    | /api/admin/stats                      | Dashboard statistics   |
| GET    | /api/admin/orders                     | All orders             |
| PUT    | /api/admin/orders/{id}/status?status= | Update order status    |
| GET    | /api/admin/users                      | All users              |
| DELETE | /api/admin/products/{id}              | Delete product         |

---

## 🗂️ Project Structure

```
ecommerce-app/
├── frontend/                # React app
│   ├── public/
│   └── src/
│       ├── components/      # Navbar, ProductCard, Toast
│       ├── pages/           # HomePage, CartPage, Checkout, AdminDashboard, Login, Signup
│       └── services/        # API service (axios)
├── src/                     # Spring Boot backend
│   └── main/
│       ├── java/com/ecommerce/
│       │   ├── config/      # Security, AdminInitializer
│       │   ├── controller/  # REST controllers
│       │   ├── dto/         # Data Transfer Objects
│       │   ├── exception/   # Global exception handler
│       │   ├── model/       # JPA entities
│       │   ├── repository/  # Spring Data JPA repositories
│       │   ├── security/    # JWT utils, filters
│       │   └── service/     # Business logic
│       └── resources/
│           └── application.properties
├── Dockerfile               # For Render deployment
├── pom.xml
└── README.md
```

---

## 🌐 Live Demo (Coming Soon)
- Frontend: `https://eshop-app.vercel.app`
- Backend API: `https://eshop-api.onrender.com`

*(Will be updated after deployment.)*

---

## 📝 License
This project is open source and available under the [MIT License](LICENSE).

---

## 🙋‍♂️ Author
[ShreeBhumikha](https://github.com/ShreeBhumikha)
