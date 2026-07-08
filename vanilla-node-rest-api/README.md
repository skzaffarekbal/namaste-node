# Vanilla Node.js REST API

A simple, lightweight REST API built with vanilla Node.js (no external frameworks) for managing products. This project demonstrates core Node.js concepts including HTTP server creation, routing, file operations, and asynchronous programming.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Scripts](#scripts)
- [File Structure](#file-structure)

## ✨ Features

- **Pure Node.js** - No external frameworks, built with native Node.js modules
- **RESTful API** - Full CRUD operations for products
- **JSON Storage** - File-based data persistence using JSON
- **Async/Promises** - Asynchronous data operations
- **Hot Reload** - Development mode with nodemon for automatic server restart
- **Error Handling** - Basic error handling and 404 responses

## 📁 Project Structure

```
vanilla-node-rest-api/
├── controller/
│   └── productController.js    # API request handlers
├── models/
│   └── productModel.js         # Data models and database operations
├── data/
│   └── products.json           # Product data storage
├── server.js                   # Main server file
├── util.js                     # Utility functions
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **HTTP**: Native `http` module
- **Data Storage**: JSON file
- **Development Tool**: Nodemon
- **Version**: v1.0.0

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd vanilla-node-rest-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🚀 Usage

### Development Mode (with hot reload)
```bash
npm run dev
```
The server will start at `http://127.0.0.1:5000` and automatically restart on file changes.

### Production Mode
```bash
npm start
```
The server will start at `http://127.0.0.1:5000`

### Custom Port
```bash
PORT=3000 npm start
```

## 📡 API Endpoints

All endpoints are prefixed with `/api/products`

### 1. Get All Products
- **Endpoint**: `GET /api/products`
- **Description**: Retrieve all products
- **Response**: Array of product objects

**Example:**
```bash
curl http://127.0.0.1:5000/api/products
```

### 2. Get Single Product
- **Endpoint**: `GET /api/products/:id`
- **Description**: Retrieve a specific product by ID
- **Parameters**: `id` (product ID)
- **Response**: Product object or 404 error

**Example:**
```bash
curl http://127.0.0.1:5000/api/products/1
```

### 3. Create Product
- **Endpoint**: `POST /api/products`
- **Description**: Create a new product
- **Request Body** (JSON):
  ```json
  {
    "name": "Product Name",
    "description": "Product Description",
    "price": 99.99
  }
  ```
- **Response**: Created product object with auto-generated UUID

**Example:**
```bash
curl -X POST http://127.0.0.1:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "description": "A new product",
    "price": 49.99
  }'
```

### 4. Update Product
- **Endpoint**: `PUT /api/products/:id`
- **Description**: Update an existing product
- **Parameters**: `id` (product ID)
- **Request Body** (JSON):
  ```json
  {
    "name": "Updated Name",
    "description": "Updated Description",
    "price": 149.99
  }
  ```
- **Response**: Updated product object

**Example:**
```bash
curl -X PUT http://127.0.0.1:5000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product",
    "description": "Updated description",
    "price": 79.99
  }'
```

### 5. Delete Product
- **Endpoint**: `DELETE /api/products/:id`
- **Description**: Delete a product
- **Parameters**: `id` (product ID)
- **Response**: Success response or 404 error

**Example:**
```bash
curl -X DELETE http://127.0.0.1:5000/api/products/1
```

## 🔧 Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Start | `npm start` | Start the server in production mode |
| Dev | `npm run dev` | Start the server in development mode with hot reload |

## 📝 Sample Data

The API comes with sample product data in `data/products.json`:
- Airpods Wireless Bluetooth Headphones ($89.99)
- iPhone 11 Pro 256GB Memory ($599.99)
- Cannon EOS 80D DSLR Camera ($929.99)
- Sony Playstation 4 Pro White Version ($399.99)
- Logitech G-Series Gaming Mouse ($49.99)

## 🎯 Key Files Explained

### `server.js`
Main server file that creates the HTTP server and handles routing for all API endpoints.

### `controller/productController.js`
Contains all request handler functions:
- `getProducts()` - Get all products
- `getProduct()` - Get single product
- `createProduct()` - Create new product
- `updateProduct()` - Update existing product
- `deleteProduct()` - Delete product

### `models/productModel.js`
Data access layer with methods:
- `findAll()` - Retrieve all products
- `findById()` - Find product by ID
- `create()` - Add new product with UUID
- `update()` - Update product data
- `deleteById()` - Remove product

### `util.js`
Utility functions:
- `getPostData()` - Parse incoming POST/PUT request body
- `writeDataToFile()` - Write data to JSON file

## 💡 Learning Outcomes

This project demonstrates:
- Building HTTP servers with Node.js native modules
- RESTful API design principles
- Request routing and method handling
- Asynchronous programming with Promises
- File I/O operations
- JSON data handling
- Error handling in Node.js

## 📄 License

ISC

## 👨‍💻 Author

Created as a learning project for vanilla Node.js REST API development.