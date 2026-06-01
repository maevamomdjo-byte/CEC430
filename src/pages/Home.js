import React from 'react';

import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';

function Home({
  products = [],
  handleClick,
  search,
  setSearch
}) {

  return (

    <div>

      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <div className="container mt-4">

        <div className="row">

        {products.length > 0 ? (
          products.map((product) => (
            <div
              className="col-lg-4 col-md-6 mb-4"
              key={product.id}
            >
              <ProductCard
                product={product}
                handleClick={handleClick}
              />
            </div>
          ))
        ) : (
          <div className="col-12">
            <p className="text-center">Aucun produit trouvé.</p>
          </div>
        )}

      </div>

      </div>

    </div>
  );
}

export default Home;