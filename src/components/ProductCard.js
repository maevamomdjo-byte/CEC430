import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product, handleClick }) {

  const navigate = useNavigate();

  const openProduct = () => {
    handleClick(product.id);
    navigate(`/product/${product.id}`);
  };

  return (

    <motion.div

      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}

      whileHover={{ scale: 1.05 }}

      className="card shadow h-100"

    >

      <img src={product.image} alt={product.name || "Product image"} className="card-img-top product-img" />

      <div className="card-body text-center">

        <h5>{product.name}</h5>
        <p>{product.country}</p>
        <h6>{product.price}</h6>

        <button className="btn btn-success" onClick={openProduct}>
          View
        </button>

        <p>Clicks: {product.clicks}</p>

      </div>

    </motion.div>
  );
}

export default ProductCard;