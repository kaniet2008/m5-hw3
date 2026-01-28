import React from 'react';
import ProductCard from './ProductCard';

const ProductList = () => {
  const products = [
    { id: 1, name_product: 'зарядниккк', price: 55000 },
    { id: 2, name_product: 'водааааааа', price: 2500 },
    { id: 3, name_product: 'музыкааааа', price: 1500 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductList;