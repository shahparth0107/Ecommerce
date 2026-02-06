# Testing Guide

## Prerequisites
Ensure your dependencies are installed:
```bash
npm install
```

## Step 1: Start the Server
You need the server running to accept requests. Open a terminal and run:

```bash
npm run dev
```
*You should see "Server is running on port 3000" and "Connected to MongoDB"*

## Step 2: Run the API Tests
Open a **new** terminal window (keep the server running in the first one) and run:

```bash
npm run test:api
```

This script will automatically:
1.  Create a Product
2.  List Products
3.  Add items to a Cart
4.  Place an Order
5.  List Orders
6.  Verify the Cart is empty

## Step 3: Verify Database Entries [NEW]
To confirm that the data is actually stored in MongoDB, run:

```bash
npm run verify:db
```

This will connect directly to your MongoDB (Atlas or Local) and print all Products, Carts, and Orders found in the database.
