import app from '../src/app';
import { clearProducts } from '../src/db/products';

beforeEach(() => {
  clearProducts();
});

describe('Product API', () => {
  it('GET /api/products should return empty array', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/products',
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.body);
    expect(body).toEqual([]);
  });

  it('POST /api/products should create product', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/products',
      payload: {
        name: 'Laptop',
        description: 'Gaming laptop',
        price: 1200,
        category: 'electronics',
        inStock: true,
      },
    });

    expect(response.statusCode).toBe(201);

    const body = JSON.parse(response.body);

    expect(body.name).toBe('Laptop');
    expect(body.price).toBe(1200);
    expect(body.id).toBeDefined();
  });

  it('GET /api/products/:id should return product', async () => {
    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/products',
      payload: {
        name: 'Laptop',
        description: 'Gaming laptop',
        price: 1200,
        category: 'electronics',
        inStock: true,
      },
    });

    const created = JSON.parse(createResponse.body);
    const id = created.id;

    const response = await app.inject({
      method: 'GET',
      url: `/api/products/${id}`,
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.body);
    expect(body.id).toBe(id);
    expect(body.name).toBe('Laptop');
  });

  it('DELETE /api/products/:id should delete product', async () => {
    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/products',
      payload: {
        name: 'Laptop',
        description: 'Gaming laptop',
        price: 1200,
        category: 'electronics',
        inStock: true,
      },
    });

    const created = JSON.parse(createResponse.body);
    const id = created.id;

    const response = await app.inject({
      method: 'DELETE',
      url: `/api/products/${id}`,
    });

    expect(response.statusCode).toBe(204);

    const getAfterDelete = await app.inject({
      method: 'GET',
      url: `/api/products/${id}`,
    });

    expect(getAfterDelete.statusCode).toBe(404);
  });

  it('PUT /api/products/:id should update product', async () => {
    const createResponse = await app.inject({
      method: 'POST',
      url: '/api/products',
      payload: {
        name: 'Laptop',
        description: 'Gaming laptop',
        price: 1200,
        category: 'electronics',
        inStock: true,
      },
    });

    const created = JSON.parse(createResponse.body);
    const id = created.id;

    const updateResponse = await app.inject({
      method: 'PUT',
      url: `/api/products/${id}`,
      payload: {
        name: 'Updated Laptop',
        description: 'Updated description',
        price: 1500,
        category: 'electronics',
        inStock: false,
      },
    });

    const updated = JSON.parse(updateResponse.body);

    expect(updateResponse.statusCode).toBe(200);

    expect(updated.id).toBe(id);
    expect(updated.name).toBe('Updated Laptop');
    expect(updated.price).toBe(1500);
    expect(updated.description).toBe('Updated description');
  });

  it('GET /api/products/:id should return 400 for invalid UUID', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/products/123',
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.message).toBe('Invalid productId');
  });
});
