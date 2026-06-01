import React from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails({ products }) {

  const { id } = useParams();

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2 className="m-5">Product not found</h2>;
  }

  return (
    <div className="container mt-5">

      <div className="card p-4 shadow">

        <img src={product.image} className="product-image" alt="" />

        <h1 className="mt-3">{product.name}</h1>
        <h4>{product.country}</h4>
        <h3>{product.price}</h3>

        <p>{product.description}</p>

        <h5>Clicks: {product.clicks}</h5>

      </div>

    </div>
  );
}

export default ProductDetails;