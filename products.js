// Sample product data
const products = [
    { id: 'prod1', name: "Wireless Headphones", price: 99.99, description: "Premium sound quality" },
    { id: 'prod2', name: "Smart Watch", price: 199.99, description: "Track your fitness" },
    { id: 'prod3', name: "Phone Case", price: 24.99, description: "Shockproof protection" }
  ];
  
  module.exports = {
    getAll: (baseUrl) => {
      return products.map(p => ({
        ...p,
        shareLink: `${baseUrl}/product/${p.id}`
      }));
    },
    getById: (id, baseUrl) => {
      const product = products.find(p => p.id === id);
      if (!product) return null;
      return {
        ...product,
        shareLink: `${baseUrl}/product/${product.id}`
      };
    }
  };
  