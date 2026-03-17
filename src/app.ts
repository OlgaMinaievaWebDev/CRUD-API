import Fastify from 'fastify';
import { createProduct, getAllProducts, getProductById } from './db/products';
import { CreateProductInput } from './models/product';

// create Fastify instance
const app = Fastify({ logger: true });

// test route (health check)
app.get('/', async () => {
  return { message: 'API is running' };
});

// GET all products
app.get('/api/products', async () => {
  return getAllProducts();
});

app.get('/api/products/:productId', async (request, reply) => {
  const {productId} = request.params as {productId:string}
  const product = getProductById(productId);
  if (!product) return reply.code(404).send({ message: 'Product not found' });
  return reply.send(product);
});

app.post('/api/products', async (request, reply) => {
  const data = request.body as CreateProductInput;
  if (typeof data.name !== 'string' || data.name.trim() === '') {
    return reply.code(400).send({ message: 'Name is required' });
  }
  if (typeof data.price !== 'number' || data.price <= 0) {
    return reply.code(400).send({ message: 'Price must be a positive number' });
  }
  if (typeof data.description !== 'string' || data.description.trim() === '') {
    return reply.code(400).send({ message: 'Please add description' });
  }
  if (typeof data.category !== 'string' || data.category.trim() === '') {
    return reply.code(400).send({ message: 'Please add category' });
  }
  if (typeof data.inStock !== 'boolean') {
    return reply.code(400).send({ message: 'Must be true or false' });
  }
  const product = createProduct(data);
  return reply.code(201).send(product);
});

export default app;
