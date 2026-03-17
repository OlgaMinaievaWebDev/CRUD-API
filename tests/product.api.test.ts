import app from '../src/app';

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
});
