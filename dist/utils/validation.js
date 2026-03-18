"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateData = validateData;
function validateData(data) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
        return 'Name is required';
    }
    if (typeof data.price !== 'number' || data.price <= 0) {
        return 'Price must be a positive number';
    }
    if (typeof data.description !== 'string' || data.description.trim() === '') {
        return 'Please add description';
    }
    if (typeof data.category !== 'string' || data.category.trim() === '') {
        return 'Please add category';
    }
    if (typeof data.inStock !== 'boolean') {
        return 'Must be true or false';
    }
    return null;
}
