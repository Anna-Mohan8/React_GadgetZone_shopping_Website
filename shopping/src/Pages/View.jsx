import { faStar } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Swal from 'sweetalert2'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addCart } from '../redux/slices/cartSlice'





function View() {
  const {id} = useParams()
  console.log(id);
  const {allProducts} = useSelector(state=>state.productReducer)
  const [product,setProduct] = useState({})
  const userWishlist = useSelector(state=>state.wishlistReducer)
  const userCart = useSelector(state=>state.cartReducer)
  const dispatch = useDispatch()
  console.log(userWishlist);
  

  useEffect(()=> {
    setProduct( allProducts?.find(item=>item.id==id))
  },[])
  // console.log(product);

  const handleWishlist = () => {
    // check the product already in the wishlist
    const existingItem = userWishlist?.find(item=>item.id==product?.id)
    if (existingItem) {
      Swal.fire({
        title: "sorry",
        text: "close in 2 seconds",
        icon : "error",
        confirmButtonText:"OK"
      })

    }else{
      dispatch(addToWishlist(product))
    }
  }

  const handleCart = () => {
    // check the product already in the Cart
    const existingItem = userCart?.find(item=>item.id==product?.id)
   dispatch(addCart(product))
   Swal.fire({
    title:"Success",
    text: existingItem? `${existingItem.title} quantity incremented` : "Product added to Bag",
    icon : "success",
    confirmButtonText: "Ok"
   })
  }
  
  
  return (
  
<>
<Header />

<div className="container my-5 pt-5">

  <div className="row g-5 align-items-center">

    
    <div className="col-lg-6">
      <p className="text-primary fw-bold text-uppercase">
        {product?.category}
      </p>

      <h2 className="fw-bold mb-3">
        {product?.title}
      </h2>

      <h3 className="text-primary fw-bold mb-3">
        ${product?.price}
      </h3>

      <p className="text-muted">
        {product?.description}
      </p>
      
      <hr />
    {/* Product Image */}
      <div className="bg-light rounded p-4 text-center">
        <img className="img-fluid" style={{ height: "350px", objectFit: "contain" }} src={product?.thumbnail} alt="product" />
      </div>

      <div className='d-flex justify-content-evenly mt-3'>
            <button onClick={handleWishlist} className='btn btn-danger'>ADD TO WISHLIST</button>
            <button onClick={handleCart} className='btn btn-success'>ADD TO BAG</button>

          </div>


    </div>

    {/* Product Details */}
    <div className="col-lg-6 ">

    
      <p>Brand: {product?.brand}</p>

      <p>Category: {product?.category}</p>

      <p>Availability: In Stock</p>

      <hr />

      <h5 className="fw-bold mb-3">Customer Reviews</h5>

      {
        product?.reviews?.map((item, index) => (
          <div
            key={index}
            className="border rounded p-3 mb-3 shadow-sm"
          >

            <div className="d-flex justify-content-between">

              <b>{item?.reviewerName}</b>

              <span className="text-warning">
                {item?.rating} <FontAwesomeIcon icon={faStar} />
              </span>

            </div>

            <p className="text-muted mb-0 mt-2">
              {item?.comment}
            </p>

          </div>
        ))
      }

    </div>

  </div>

</div>

</>
)
 
}

export default View
