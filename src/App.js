import React, { useState } from 'react';

import Sidebar from './components/Sidebar';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';

import { Routes, Route } from 'react-router-dom';

function App() {

  const [search, setSearch] = useState("");

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Ndole",
      country: "Cameroon",
      price: "5,000 FCFA",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Traditional Cameroonian dish with bitter leaves and peanuts."
    },
    {
      id: 2,
      name: "Jollof Rice",
      country: "Nigeria",
      price: "4,500 FCFA",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Famous West African spicy rice dish."
    },
    {
      id: 3,
      name: "Injera",
      country: "Ethiopia",
      price: "6,000 FCFA",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Fermented flatbread served with stews."
    },
    {
      id: 4,
      name: "Couscous",
      country: "Morocco",
      price: "5,500 FCFA",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "North African dish with semolina and vegetables."
    },
    {
      id: 5,
      name: "Bunny Chow",
      country: "South Africa",
      price: "4,000 FCFA",
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Curry served inside bread."
    },
    {
      id: 6,
      name: "Thieboudienne",
      country: "Senegal",
      price: "6,500 FCFA",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Rice and fish with vegetables."
    },
    {
      id: 7,
      name: "Pilau",
      country: "Kenya",
      price: "4,800 FCFA",
      image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Spiced rice dish."
    },
    {
      id: 8,
      name: "Mafe",
      country: "Mali",
      price: "5,200 FCFA",
      image: "https://images.unsplash.com/photo-1604908554027-1b0d5f4b2d65?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Peanut stew with meat."
    },
    {
      id: 9,
      name: "Koshari",
      country: "Egypt",
      price: "4,300 FCFA",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Rice, pasta and lentils mix."
    },
    {
      id: 10,
      name: "Matoke",
      country: "Uganda",
      price: "4,700 FCFA",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop",
      clicks: 0,
      description: "Cooked green bananas."
    }
  ]);

  // CLICK FUNCTION (CORRECT)
  const handleClick = (id) => {

    const updated = products.map((p) =>
      p.id === id ? { ...p, clicks: p.clicks + 1 } : p
    );

    setProducts(updated);
  };

  // SEARCH FILTER
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="main-content">

        <Routes>

          <Route
            path="/"
            element={
              <Home
                products={filteredProducts}
                handleClick={handleClick}
                search={search}
                setSearch={setSearch}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/product/:id"
            element={<ProductDetails products={products} />}
          />

        </Routes>

      </div>

    </div>
  );
}

export default App;