import React from 'react';

function Navbar({ search, setSearch }) {

  return (

    <nav className="navbar navbar-light bg-light p-3 shadow-sm">

      <div className="container-fluid">

        <h3>African Dishes Store</h3>

        <input
          type="text"
          placeholder="Search dishes..."
          className="form-control w-50"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

    </nav>
  );
}

export default Navbar;