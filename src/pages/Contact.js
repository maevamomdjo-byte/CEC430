import React from 'react';
import { motion } from 'framer-motion';

function Contact() {

  return (

    <motion.div
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >

      <h2>Contact Us</h2>

      <div className="row">

        <div className="col-md-6">

          <div className="card p-3 shadow">

            <input className="form-control mb-2" placeholder="Name" />
            <input className="form-control mb-2" placeholder="Email" />
            <textarea className="form-control mb-2" placeholder="Message"></textarea>

            <button className="btn btn-success">
              Send
            </button>

          </div>

        </div>

        <div className="col-md-6">

          <div className="card p-3 shadow">

            <p>📍 Douala, Cameroon</p>
            <p>📞 +237 680 000 000</p>
            <p>📧 africanfood@gmail.com</p>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default Contact;