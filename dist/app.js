"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const products_1 = require("./db/products");
const validation_1 = require("./utils/validation");
const isValidUuid_1 = require("./utils/isValidUuid");
const app = (0, fastify_1.default)({ logger: true });
app.get('/', async () => {
    return { message: 'API is running' };
});
app.get('/api/products', async () => {
    return (0, products_1.getAllProducts)();
});
app.get('/api/products/:productId', async (request, reply) => {
    const { productId } = request.params;
    if (!(0, isValidUuid_1.isValidUuid)(productId)) {
        return reply.code(400).send({ message: 'Invalid productId' });
    }
    const product = (0, products_1.getProductById)(productId);
    if (!product) {
        return reply.code(404).send({ message: 'Product not found' });
    }
    return reply.send(product);
});
app.post('/api/products', async (request, reply) => {
    const data = request.body;
    const error = (0, validation_1.validateData)(data);
    if (error) {
        return reply.code(400).send({ message: error });
    }
    const product = (0, products_1.createProduct)(data);
    return reply.code(201).send(product);
});
app.put('/api/products/:productId', async (request, reply) => {
    const { productId } = request.params;
    if (!(0, isValidUuid_1.isValidUuid)(productId)) {
        return reply.code(400).send({ message: 'Invalid productId' });
    }
    const data = request.body;
    const error = (0, validation_1.validateData)(data);
    if (error) {
        return reply.code(400).send({ message: error });
    }
    const product = (0, products_1.updateProduct)(productId, data);
    if (!product) {
        return reply.code(404).send({ message: 'Product not found' });
    }
    return reply.send(product);
});
app.delete('/api/products/:productId', async (request, reply) => {
    const { productId } = request.params;
    if (!(0, isValidUuid_1.isValidUuid)(productId)) {
        return reply.code(400).send({ message: 'Invalid productId' });
    }
    const result = (0, products_1.deleteProduct)(productId);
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
exports.default = app;
