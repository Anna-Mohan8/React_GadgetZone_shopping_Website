import React from 'react'
import Products from './Products';
import { Link } from 'react-router-dom'



function Home() {
  return (
   <>
  
 
    <div style={{marginTop:'55px'}} className=" container-fluid px-4 py-4 pb-1 ">

      <div className=" row align-items-center bg-dark text-white rounded overflow-hidden " style={{minHeight:"500px"}}>

        <div className="col-md-6 p-5">

          <span className=" bg-danger  p-1 mb-3">
            Latest Collections
          </span>

          <h1 className="fw-bold ">
            Discover the Latest in Electronics 
          </h1>

          <p className="fs-5 text-white mt-3">
            Explore smartphones, laptops, accessories and more. Find the right gadgets to match your lifestyle. 
          </p>

          <Link to={'/products'} className="btn btn-danger btn-lg mt-3">
            Explore Now →
          </Link>

        </div>

        <div className="col-md-6 p-2 text-center">

          <img style={{width:"450", height:"450"}}
            src="https://png.pngtree.com/thumb_back/fw800/background/20230704/pngtree-essential-tech-a-collection-of-computers-devices-and-office-equipment-including-image_3748457.jpg"
            alt="no image"
            className="img-fluid rounded-2"
          />

        </div>

      </div>

    </div>
    <Products home={true}/>
   </>
  );
  
}

export default Home
