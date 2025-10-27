var products = [
  {
    productId: 101,
    productName: "Wireless Mouse",
    productDescription: "Ergonomic wireless mouse with adjustable DPI settings.",
    price: 1299.99,
    imageUrl: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SL1500_.jpg"
  },
  {
    productId: 102,
    productName: "Mechanical Keyboard",
    productDescription: "RGB backlit mechanical keyboard with blue switches.",
    price: 3499.00,
    imageUrl: "https://m.media-amazon.com/images/I/71cngIxkJ-L._SL1500_.jpg"
  },
  {
    productId: 103,
    productName: "Noise Cancelling Headphones",
    productDescription: "Over-ear headphones with active noise cancellation and long battery life.",
    price: 5999.50,
    imageUrl: "https://m.media-amazon.com/images/I/61f1vGZ4H-L._SL1500_.jpg"
  },
  {
    productId: 104,
    productName: "Smartwatch",
    productDescription: "Fitness tracking smartwatch with heart rate monitor and GPS.",
    price: 7499.00,
    imageUrl: "https://m.media-amazon.com/images/I/61imYpK33qL._SL1500_.jpg"
  },
]
function getProducts()
{
    return products;
}
module.exports={getProducts}
