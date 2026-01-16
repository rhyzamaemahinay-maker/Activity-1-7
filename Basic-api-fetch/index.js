import fetch from 'node-fetch';


async function fetchUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  console.log('Users:', users);
}


async function fetchProducts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const products = await response.json();
  console.log('Products:', products);
}


fetchUsers();
fetchProducts();
