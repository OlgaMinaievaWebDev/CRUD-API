import Fastify from 'fastify';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from './db/products';
import { CreateProductInput } from './models/product';
import { validateData } from './utils/validation';
import { isValidUuid } from './utils/isValidUuid';

const app = Fastify({ logger: true });

app.get('/', async () => {
  return { message: 'API is running' };
});

app.get('/api/products', async () => {
  return getAllProducts();
});

app.get('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };

  if (!isValidUuid(productId)) {
    return reply.code(400).send({ message: 'Invalid productId' });
  }

  const product = getProductById(productId);

  if (!product) {
    return reply.code(404).send({ message: 'Product not found' });
  }

  return reply.send(product);
});

app.post('/api/products', async (request, reply) => {
  const data = request.body as CreateProductInput;
  const error = validateData(data);

  if (error) {
    return reply.code(400).send({ message: error });
  }

  const product = createProduct(data);
  return reply.code(201).send(product);
});

app.put('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };

  if (!isValidUuid(productId)) {
    return reply.code(400).send({ message: 'Invalid productId' });
  }

  const data = request.body as CreateProductInput;
  const error = validateData(data);

  if (error) {
    return reply.code(400).send({ message: error });
  }

  const product = updateProduct(productId, data);

  if (!product) {
    return reply.code(404).send({ message: 'Product not found' });
  }

  return reply.send(product);
});

app.delete('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };

  if (!isValidUuid(productId)) {
    return reply.code(400).send({ message: 'Invalid productId' });
  }

  const result = deleteProduct(productId);

  if (!result) {
    return reply.code(404).send({ message: 'Product not found' });
  }

  return reply.code(204).send();
});

app.setNotFoundHandler((request, reply) => {
  return reply.code(404).send({ message: 'Route not found' });
});

app.setErrorHandler((error, request, reply) => {
  request.log.error(error);
  return reply.code(500).send({ message: 'Internal server error' });
});

export default app;
