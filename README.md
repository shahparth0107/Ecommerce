# 🛒 E-Commerce REST API

A fully typed RESTful e-commerce backend built with TypeScript, Express, and MongoDB — covering product management, shopping cart, order processing, and role-based authentication.

---

## Tech Stack

**Runtime:** Node.js  
**Language:** TypeScript  
**Framework:** Express.js v5  
**Database:** MongoDB (Mongoose)  
**Auth:** JWT + bcryptjs  
**Tools:** ts-node, nodemon, Postman

---

## Features

- **JWT Authentication** — Secure login/register with token-based auth; role separation between Admin and Customer
- **Product Management** — Full CRUD for products with stock tracking
- **Shopping Cart** — Add, remove, update quantities, and clear cart per user
- **Order Processing** — Place orders from cart with automatic stock deduction; order history per user
- **Admin Controls** — Admin-only routes for managing products and viewing all orders
- **Input Validation** — Request validation across all endpoints
- **Typed Codebase** — 100% TypeScript with strict type definitions for all models and route handlers
- **Test Scripts** — Dedicated scripts for testing auth, customer flow, and admin features

---

## Project Structure

```
Ecommerce/
├── src/
│   ├── index.ts           # App entry point
│   ├── models/            # Mongoose schemas (User, Product, Cart, Order)
│   ├── routes/            # Express routers
│   ├── middleware/        # Auth middleware
│   └── scripts/           # Seed and test scripts
├── frontend/              # Frontend (WIP)
├── POSTMAN_GUIDE.md       # Postman testing reference
├── TESTING_GUIDE.md       # Manual testing guide
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
git clone https://github.com/shahparth0107/Ecommerce.git
cd Ecommerce
npm install
```

### Environment Variables

Create a `.env` file in the root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

### Run the Server

```bash
# Development
npm run dev

# Build & Run Production
npm run build
npm start
```

### Seed Admin User

```bash
npm run seed:admin
```

---

## API Endpoints

### Auth
| Method | Endpoint             | Description         |
|--------|----------------------|---------------------|
| POST   | `/auth/register`     | Register a user     |
| POST   | `/auth/login`        | Login, returns JWT  |

### Products
| Method | Endpoint             | Description              | Access  |
|--------|----------------------|--------------------------|---------|
| GET    | `/products`          | List all products        | Public  |
| GET    | `/products/:id`      | Get single product       | Public  |
| POST   | `/products`          | Create product           | Admin   |
| PUT    | `/products/:id`      | Update product           | Admin   |
| DELETE | `/products/:id`      | Delete product           | Admin   |

### Cart
| Method | Endpoint             | Description              | Access    |
|--------|----------------------|--------------------------|-----------|
| GET    | `/cart/:userId`      | Get user cart            | Customer  |
| POST   | `/cart/add`          | Add item to cart         | Customer  |
| POST   | `/cart/remove`       | Remove item from cart    | Customer  |
| DELETE | `/cart/:userId`      | Clear cart               | Customer  |

### Orders
| Method | Endpoint             | Description              | Access    |
|--------|----------------------|--------------------------|-----------|
| POST   | `/orders`            | Place order from cart    | Customer  |
| GET    | `/orders`            | List all orders          | Admin     |
| GET    | `/orders/:id`        | Get single order         | Admin     |

---

## Testing

Refer to [POSTMAN_GUIDE.md](./POSTMAN_GUIDE.md) for ready-to-use Postman requests.

```bash
# Run auth tests
npm run test:auth

# Run customer flow tests
npm run test:customer

# Run admin feature tests
npm run test:admin
```

---

## Author

**Parth Shah** — [GitHub](https://github.com/shahparth0107)
