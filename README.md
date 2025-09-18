# E-Commerce Web Application 🛒💻

**E-Commerce App** is a full-stack online shopping platform built using **MERN stack** (MongoDB, Express.js, React.js, Node.js). The application allows users to browse products, add items to cart, place orders, and manage their accounts. It follows a **modular MVC architecture**, ensuring scalability, maintainability, and clean code organization.  

This project highlights practical skills in **RESTful API development, user authentication, CRUD operations, image handling, order management, and responsive design**.

---

## Table of Contents

- [Project Overview](#project-overview)  
- [Key Features](#key-features)  
- [Tech Stack](#tech-stack)  
- [Architecture](#architecture)  
- [Installation](#installation)  
- [Folder Structure](#folder-structure)  

---

## Project Overview

In the competitive e-commerce space, providing a seamless shopping experience is crucial. This application enables users to:

1. **Browse and search products** with rich details and images.  
2. **Add products to cart** and place orders using Cash on Delivery (COD).  
3. **Manage accounts** with secure authentication and profile updates.  
4. **Admin functionality** for managing products, categories, and orders.  

The project implements **real-world backend practices** like database design, API routing, middleware integration, and modular architecture.

---

## Key Features 🛍️📦

### 1. User Authentication
- Secure signup/login system using **JWT (JSON Web Tokens)**.  
- Passwords are **hashed** using bcrypt before storage.  
- Role-based access for **users** and **admins**.

### 2. Product Management
- Admins can **create, read, update, delete products and categories**.  
- Products include details such as name, description, price, quantity, and images.  

### 3. Cart & Order Management
- Users can **add/remove products from cart**.  
- Orders include product details, payment info (COD by default), buyer info, and status tracking.  
- Status can be updated: `Not Process`, `Processing`, `Shipped`, `Delivered`, `Cancelled`.

### 4. Image Handling
- Product images are stored and served via **Cloudinary**.  
- Image upload and processing handled in backend using `multer` and `multer-storage-cloudinary`.

### 5. Responsive Frontend
- Built with **React.js**, fully responsive across devices.  
- Smooth navigation using **React Router Dom** and intuitive UI components.  

---

## Tech Stack 🖥️

- **Frontend**: React.js, Ant Design, Axios, React Router  
- **Backend**: Node.js, Express.js, MongoDB, Mongoose  
- **Authentication**: JWT, bcrypt  
- **Image Storage**: Cloudinary  
- **Middleware**: Custom Error Handling  
- **Utilities**: Colors, Moment.js, Slugify  
- **Development Tools**: Nodemon, Concurrently  

> COD is used for Payment.

---

## Architecture

- **MVC Design Pattern**:
  - **Models**: MongoDB schemas for Users, Products, Orders, Categories.  
  - **Controllers**: Backend logic for handling routes and database interactions.  
  - **Routes**: API endpoints for users, products, orders, and categories.  
  - **Middlewares**: Authentication, validation, error handling.  
  - **Helpers/Utils**: Utility functions for common operations.

This structure ensures **clean separation of concerns**, maintainability, and scalability.

---

## Installation 🚀

### Prerequisites
- Node.js & npm  
- MongoDB (local or Atlas)  
- Git  

### Steps

1. Clone the repository:

```bash
git clone <repository_url>
cd ecommerce-app
```

2. Install Dependencies:
```bash
npm install
```

3. Create .env file for frontend:
   ```bash
   REACT_APP_API: <You react app url>
   ```
   
4.Create .env file for backend:
```bash
PORT=<port number>
DEV_MODE=development or production
MONGO_URL=<Your mongo url>
JWT_SECRET= <your jwt secret>
CLOUDINARY_PUBLIC_KEY= <public key>
CLOUDINARY_API_KEY= <api_key>
CLOUDINARY_API_SECRET= < api_secret>
```

5. Run the development sevrer:
```bash
npm run dev
```

6. Open the app in your browser
```bash
http://localhost:3000
```

---

## Folder Structure
```
ecommerce-app/
│
├─ client/                  # React frontend
├─ config/                  # DB and Cloudinary configuration
├─ controllers/             # API logic
├─ helpers/                 # Utility functions
├─ middlewares/             # Authentication, validation
├─ models/                  # Mongoose schemas
├─ routes/                  # API endpoints
├─ server.js                # Entry point
└─ package.json
```
