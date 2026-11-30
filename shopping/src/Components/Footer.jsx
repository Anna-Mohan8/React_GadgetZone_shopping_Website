 import React from 'react'
import { Link } from 'react-router-dom'
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaInstagram, FaFacebook, FaWhatsapp,  FaMobile } from "react-icons/fa";

function Footer() {
  return (
    <div  className='container-fluid text-light bg-primary pt-4 mt-5'>
      <div className='container'>
        <div className='row gy-4'>
          <div className='col-lg-4 col-md-6'>
            <h5 className='fw-bold d-flex align-items-center gap-2'>
              <FaMobile/> GadgetZone
            </h5>
            <p style={{ fontSize: '14px' }}>
              GadgetZone your one-stop destination for the latest electronics and gadgets. Discover the technology that makes life easier.
            </p>
            
          </div>
          <div className='col-lg-2 col-md-3 col-sm-6'>
            <h5>Links</h5>
            <div className='d-flex flex-column gap-1' style={{ fontSize: '14px' }}>
              <Link to={'/'} className='text-white text-decoration-none'>Home</Link>
              <Link to={'/products'} className='text-white text-decoration-none'>Products</Link>
              <Link to={'/wishlist'} className='text-white text-decoration-none'>Wishlist</Link>
              <Link to={'/cart'} className='text-white text-decoration-none'>Cart</Link>
            </div>
          </div>
          <div className='col-lg-2 col-md-3 col-sm-6'>
            <h5>Categories</h5>
            <div className='d-flex flex-column ' style={{ fontSize: '14px' }}>
             <p className='mb-1'>Smartphones</p>
             <p  className='mb-1'>Laptops</p>
             <p  className='mb-1'>Tablets</p>
             <p  className='mb-1'>Accessories</p>
            </div>
          </div>
          <div className='col-lg-4 col-md-12'>
            <h5>Contact Us</h5>
            <div className='d-flex mb-3'>
              <input 
                type="text" 
                className='form-control me-2' 
                placeholder='Email Here' 
                style={{ fontSize: '14px' }}
              />
              <button className='btn btn-danger text-white'>
                Send
              </button>
            </div>
            <div className='fs-5 d-flex gap-3'>
              <FaFacebook />
              <FaWhatsapp />
              <FaInstagram />
              <MdEmail />
              <FaPhoneAlt />
            </div>
          </div>

        </div>
        <div className='text-center mt-4 pt-3 border-top' style={{ fontSize: '13px' }}>
          Copyright © 2026 Batch. Built with React Redux.
        </div>
      </div>
    </div>
  )
}

export default Footer