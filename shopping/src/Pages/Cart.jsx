import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCart, emptyCart, incrementCart, removeCartItem } from '../redux/slices/cartSlice'
import Swal from 'sweetalert2'

function Cart() {

const userCart = useSelector(state => state.cartReducer)
const dispatch = useDispatch()
const navigate = useNavigate()

const [cartTotal, setcartTotal] = useState(0)

useEffect(() => {
setcartTotal(userCart?.reduce((acc, curr) => acc + curr.totalPrice, 0))
}, [userCart])

const handleDecrementCart = (product) => {
if (product.quantity > 1) {
dispatch(decrementCart(product.id))
} else {
dispatch(removeCartItem(product.id))
}
}

const handleCheckout = () => {
dispatch(emptyCart())

Swal.fire({
  title: "Order placed",
  text: "Thank you for purchasing with us",
  icon: "success",
  confirmButtonText: "Ok"
})

navigate('/')

}

return (
<>
<Header />

  <div className="container my-5 pt-5">

    <h2 className="fw-bold mb-4">Shopping Bag ({userCart.length} Items)</h2>

    {
      userCart.length > 0 ?

        <div className="row g-4">

          <div className="col-lg-8">

            {
              userCart.map((item) => (

                <div key={item.id} className="card mb-3 shadow-sm border-0">

                  <div className="row g-0 align-items-center">

                    <div className="col-4 col-md-3 p-3">

                      <img src={item?.thumbnail || item?.image} alt={item?.title} className="img-fluid rounded"
                        style={{ height: "150px", width: "100%", objectFit: "contain" }}
                      />

                    </div>

                    <div className="col-8 col-md-9">

                      <div className="card-body">

                        <h5 className="fw-bold">{item?.title}</h5>

                        <p className="text-muted mb-2">{item?.category}</p>

                        <h5 className="text-primary fw-bold">$ {item?.price}</h5>

                        <div className="d-flex align-items-center mt-3">

                          <button
                            onClick={() => handleDecrementCart(item)}
                            className="btn btn-outline-secondary btn-sm"
                          >
                            -
                          </button>

                          <span className="mx-3 fw-bold">{item?.quantity}</span>

                          <button
                            onClick={() => dispatch(incrementCart(item?.id))}
                            className="btn btn-outline-secondary btn-sm"
                          >
                            +
                          </button>

                          <button
                            onClick={() => dispatch(removeCartItem(item?.id))}
                            className="btn btn-outline-danger btn-sm ms-auto"
                          >
                            Remove
                          </button>

                        </div>

                        <p className="fw-bold mt-3 mb-0">
                          Total: $ {item?.totalPrice}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))
            }

            <div className="d-flex justify-content-between mt-4">

              <Link to="/" className="btn btn-danger">
                SHOP MORE
              </Link>

              <button
                onClick={() => dispatch(emptyCart())}
                className="btn btn-success"
              >
                EMPTY BAG
              </button>

            </div>

          </div>

          <div className="col-lg-4">

            <div className="card shadow-sm border p-4">

              <h4 className="fw-bold mb-4">Order Summary</h4>

              <div className="d-flex justify-content-between mb-3">
                <span>Total Items</span>
                <span>{userCart.reduce((acc, curr) => acc + curr.quantity, 0)}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span>$ {cartTotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Delivery</span>
                <span className="text-success">Free</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <h5 className="fw-bold">Total Amount</h5>
                <h5 className="fw-bold text-primary">$ {cartTotal}</h5>
              </div>

              <button
                onClick={handleCheckout}
                className="btn btn-primary w-100 py-2 fw-bold"
              >
                PLACE ORDER
              </button>

            </div>

          </div>

        </div>

        :

        <div className="text-center py-5">

          <h4 className="fw-bold">Your Bag is Empty!</h4>

          <p className="text-muted">Looks like you haven't added anything to your bag.</p>

          <Link to="/" className="btn btn-primary mt-3">
            CONTINUE SHOPPING
          </Link>

        </div>
    }

  </div>

</>

)
}

export default Cart