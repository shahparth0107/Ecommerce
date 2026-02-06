# Postman Testing Guide

This guide explains how to test the E-commerce API endpoints using Postman.

## Prerequisites
1.  **Start the Server**: Ensure `npm run dev` is running in your terminal.
2.  **Base URL**: All requests go to `http://localhost:3000`.

---

## 1. Product Endpoints

### Create a Product
*   **Method**: `POST`
*   **URL**: `http://localhost:3000/products`
*   **Body** (Select `raw` -> `JSON`):
    ```json
    {
      "id": "p1",
      "name": "Gaming Laptop",
      "price": 1500,
      "stock": 10
    }
    ```
*   **Expected Status**: `201 Created`

### List All Products
*   **Method**: `GET`
*   **URL**: `http://localhost:3000/products`
*   **Expected Status**: `200 OK`

### Get Single Product
*   **Method**: `GET`
*   **URL**: `http://localhost:3000/products/p1`
*   **Expected Status**: `200 OK`

---

## 2. Cart Endpoints

### Add to Cart
*   **Method**: `POST`
*   **URL**: `http://localhost:3000/cart/add`
*   **Body** (JSON):
    ```json
    {
      "userId": "user123",
      "productId": "p1",
      "quantity": 1
    }
    ```
*   **Expected Status**: `200 OK`

### Get User Cart
*   **Method**: `GET`
*   **URL**: `http://localhost:3000/cart/user123`
*   **Expected Status**: `200 OK`

### Remove from Cart
*   **Method**: `POST`
*   **URL**: `http://localhost:3000/cart/remove`
*   **Body** (JSON):
    ```json
    {
      "userId": "user123",
      "productId": "p1"
    }
    ```
*   **Expected Status**: `200 OK`

### Clear Cart
*   **Method**: `DELETE`
*   **URL**: `http://localhost:3000/cart/user123`
*   **Expected Status**: `204 No Content`

---

## 3. Order Endpoints

### Place Order (Checkout)
*   **Method**: `POST`
*   **URL**: `http://localhost:3000/orders`
*   **Body** (JSON):
    ```json
    {
      "userId": "user123"
    }
    ```
*   **Expected Status**: `201 Created`

### List All Orders
*   **Method**: `GET`
*   **URL**: `http://localhost:3000/orders`
*   **Expected Status**: `200 OK`

### Get Single Order
*   **Method**: `GET`
*   **URL**: `http://localhost:3000/orders/<ORDER_ID>`
    *   *Copy the `id` from the "Place Order" response or "List Orders" response.*
*   **Expected Status**: `200 OK`
