import React from 'react'

import {  faMobile } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {searchProduct} from '../redux/slices/productSlice';
import Badge  from 'react-bootstrap/Badge';






function Header({insideProduct}) {
  const userWishlist = useSelector(state=>state.wishlistReducer)
  const userCart = useSelector(state=>state.cartReducer)
  const dispatch = useDispatch()
  return (
    <Navbar expand="lg" className="bg-primary fixed-top">
      <Container>
        <Navbar.Brand><Link to={"/"} className='text-light text-decoration-none fw-bold '> <FontAwesomeIcon icon={faMobile} className='me-2' />
        GadgetZone</Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

           {insideProduct && <Nav.Item>
            <input onChange={e=>dispatch(searchProduct(e.target.value))} type='text' className='form-control' placeholder='Search products'  />

           </Nav.Item>}

           <Link to={"/wishlist"} className='text-light text-decoration-none fw-bold ms-5'>Wishlist <Badge pill bg="secondary">{userWishlist?.length}</Badge></Link>
           <Link to={"/cart"} className='text-light text-decoration-none fw-bold ms-5'>Bag <Badge pill bg="secondary">{userCart?.length}</Badge></Link>

          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
