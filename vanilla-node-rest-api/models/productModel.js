const products = require('../data/products.json');
const { writeDataToFile } = require('../util');
const crypto = require('node:crypto');

function findAll() {
  return new Promise((resolve, reject) => {
    resolve(products);
  });
}

function findById(id) {
  return new Promise((resolve, reject) => {
    let product = products.find((p) => p.id === id);
    resolve(product);
  });
}

function create(product) {
  return new Promise((resolve, reject) => {
    const newProduct = { id: crypto.randomUUID(), ...product };
    products.push(newProduct);
    writeDataToFile('products.json', products);
    resolve(newProduct);
  });
}

function update(id, product) {
  return new Promise((resolve, reject) => {
    let index = products.findIndex((p) => p.id === id);
    products[index] = product;
    writeDataToFile('products.json', products);
    resolve(products[index]);
  });
}

function deleteById(id) {
  return new Promise((resolve, reject) => {
    let index = products.findIndex((p) => p.id === id);
    products.splice(index, 1);
    writeDataToFile('products.json', products);
    resolve();
  });
}

module.exports = { findAll, findById, create, update, deleteById };
