import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export const Navbar = () => {
  return (
    <>



      <nav className='navbar navbar-expand-lg bg-light shop-navbar'>
        <div className="container-fluid d-flex flex-nowrap">
          <div className=' m-2'>
            <img src="/image/shopKart-logo.png" alt="" height={"55px"} />
          </div>


          <div className="dropdown category-dropdown">
            <select>
              <option value="">All Categories</option>
              <option value="">Fastion</option>
              <option value="">Home & Kitchen</option>
              <option value="">Beauty & Personal Care</option>
              <option value="">Sports & Fitness</option>
              <option value="">Books & Stationery</option>
            </select>
          </div>

          <div className='nav-link '>
            <Link to="/" className='text-decoration-none text-dark fw-bold'>Home</Link>
            <Link to="/product" className='text-decoration-none text-dark fw-bold'>Product</Link>
            <Link to="/deals" className='text-decoration-none text-dark fw-bold'>Deals</Link>
            <Link to="/aboutus" className='text-decoration-none text-dark fw-bold'> About Us</Link>
            <Link to="/contact" className='text-decoration-none text-dark fw-bold'>Contact</Link>

          </div>

          <div className='d-flex flex-row justify-content-end gap-4 text-center'>
            <div className="text-center">
              <input type="text" placeholder="Search for products..." className='search-box' />
              <button className="search-btn ">
                <i className="bi bi-search "></i>
              </button>
            </div>
            <div>
              <i className="bi bi-heart text-dark fs-4"></i>
            </div>
            <div>
              <Link to="/cart " className='text-decoration-none text-dark fw-bold'>
                <div className="position-relative d-inline-block">
                  <i className="bi bi-cart3 fs-3"></i>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    0
                  </span>
                </div>
              </Link>
            </div>

            <Link to="/login" className='text-decoration-none text-dark fw-bold'>Login</Link>

          </div>

        </div>


      </nav>


    </>

  )
}

export default Navbar
