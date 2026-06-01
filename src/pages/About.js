import React from 'react';
import { motion } from 'framer-motion';

function About() {

  return (

    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >

      <div className="text-center">

        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
          className="rounded-circle"
          width="120"
        />

        <h2 className="mt-3">African Food Store</h2>
        <p>Authentic African Restaurant Experience</p>

      </div>

      <div className="row mt-4">

        <div className="col-md-4">
          <img className="img-fluid rounded" src="https://images.unsplash.com/photo-1559339352-11d035aa65de" />
        </div>

        <div className="col-md-4">
          <img className="img-fluid rounded" src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c" />
        </div>

        <div className="col-md-4">
          <img className="img-fluid rounded" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0" />
        </div>

      </div>

    </motion.div>
  );
}

export default About;