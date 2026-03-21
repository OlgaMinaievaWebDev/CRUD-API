# CRUD-API
CRUD API assignment as per RS school Node.js course built with Fastify and TypeScript.  
This project allows creating, reading, updating, and deleting products.

---

## Installation

Clone the repository:

```bash
git clone <your-repo-link>
cd <your-project-folder>
```

Install dependencies:

``` bash
npm install
```

⚙️ Environment Variables

```bash
Create a .env file in the root directory:
cp .env.example .env
```
Example .env:
PORT=4000

## Running the Application
Development mode
```bash
npm run start:dev
```
Production mode
```bash
npm run start:prod
```

## API Endpoints
Get all products
- GET /api/products
- Get product by ID
- GET /api/products/:productId
Create product
- POST /api/products

Body example:
{
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": 1200,
  "category": "electronics",
  "inStock": true
}

Update product
- PUT /api/products/:productId
Delete product
- DELETE /api/products/:productId

🧪 Running Tests
```bash
npm test
```

Error Handling
- 400 — invalid request (e.g., wrong UUID or invalid body)
- 404 — product or route not found
- 500 — internal server error

Tech Stack
Node.js (v24+)
Fastify
TypeScript
Jest

# Notes
Data is stored in memory (not persisted)
All product IDs are generated using UUID

---