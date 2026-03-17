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
});
