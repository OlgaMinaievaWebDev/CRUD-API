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

//get product
app.get('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };
 if (!isValidUuid(productId))
   return reply.code(400).send({ message: 'Invalid productId' });
  const product = getProductById(productId);
  if (!product) return reply.code(404).send({ message: 'Product not found' });
  return reply.send(product);
});

//create a product
app.post('/api/products', async (request, reply) => {
  const data = request.body as CreateProductInput;
  const error = validateData(data);
  if (error) {
    return reply.code(400).send({ message: error });
  }
  const product = createProduct(data);
  return reply.code(201).send(product);
});

//update a product
app.put('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };
 if (!isValidUuid(productId))
   return reply.code(400).send({ message: 'Invalid productId' });
    const data = request.body as CreateProductInput;
  const error = validateData(data);
  if (error) {
    return reply.code(400).send({ message: error });
  }
  const product = updateProduct(productId, data);
  if (!product) return reply.code(404).send({ message: 'Product not found' });
  return reply.send(product);
});

//delete a product
app.delete('/api/products/:productId', async (request, reply) => {
  const { productId } = request.params as { productId: string };
  if (!productId || !isValidUuid(productId)) return reply.code(400).send({ message: 'Product id invalid (no id)' });
  const result = deleteProduct(productId);
  if (!result) return reply.code(404).send({ message: 'Product not found' });
  return reply.code(204).send();
});

export default app;
