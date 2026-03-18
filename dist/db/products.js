"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllProducts = getAllProducts;
exports.getProductById = getProductById;
exports.createProduct = createProduct;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;
exports.clearProducts = clearProducts;
const node_crypto_1 = __importDefault(require("node:crypto"));
const products = [];
function getAllProducts() {
    return products;
}
function getProductById(id) {
    return products.find((product) => product.id === id);
}
function createProduct(data) {
    const idNum = node_crypto_1.default.randomUUID();
    const newProduct = {
        id: idNum,
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        inStock: data.inStock,
    };
    products.push(newProduct);
    return newProduct;
}
function updateProduct(id, data) {
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) {
        return undefined;
    }
    products[index] = {
        id,
        ...data,
    };
    return products[index];
}
function deleteProduct(id) {
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) {
        return false;
    }
    products.splice(index, 1);
    return true;
}
function clearProducts() {
    products.length = 0;
}
