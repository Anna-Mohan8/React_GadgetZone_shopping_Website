import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { getAllProducts } from '../redux/slices/productSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';




function Products({home}) {
  const {loading,allProducts, error} = useSelector(state=> state.productReducer)

  const dispatch = useDispatch()

  // Pagination 
  const [currentPage,setCurrentPage] = useState(1)
    const [category,setCategory] = useState("All")

  const [sort,setSort] = useState("")
  const productPerPage= 8
 const productsShow = home ? allProducts?.slice(0,5) : allProducts?.filter(product =>
  category === "All" || product.category === category
).sort((a,b) => {
  if(sort === "low") return a.price - b.price
  if(sort === "high") return b.price - a.price
  return 0
})



  const totalPages = Math.ceil(productsShow?.length/productPerPage)
  const currentPageLastIndex = currentPage * productPerPage
  const currentPageFirstIndex = currentPageLastIndex - productPerPage
  const visibleProductArray = productsShow?.slice(currentPageFirstIndex,currentPageLastIndex)

  const navigateNextPage = () => {
    currentPage != totalPages && setCurrentPage(currentPage+1)
  }
  const navigatePrevtPage = () => {
    currentPage != 1 && setCurrentPage(currentPage-1)
  }



  useEffect(()=>{
    dispatch(getAllProducts())
  },[])

  return (
    <>
    <Header  insideProduct/>
    <div className='mx-5  pt-5'>
     {
      loading ?
      <div className='text-center py-5 fw-bolder'>Loading...</div>
      :
        <>

        {home && (
          <div className='text-center mb-4'>
          <h2 className='fw-bold'>OUR BEST COLLECTION</h2>
          </div>
        )}
      
     {!home && (
  <div className="d-flex align-items-center gap-3  mb-4 pt-5">

    <div className="d-flex align-items-center gap-2">
      <label className="fw-bold">Category:</label>
      <select className="form-select"
        style={{width:"180px"}}
        value={category}
        onChange={(e)=>setCategory(e.target.value)}>
        <option value="All">All Products</option>
        <option value="Smartphones">Smartphones</option>
        <option value="Laptops">Laptops</option>
        
        <option value="Accessories">Accessories</option>
      </select>
    </div>

    <div className="d-flex align-items-center gap-2">
      <label className="fw-bold">Price:</label>
      <select className="form-select"
        style={{width:"180px"}}
        value={sort}
        onChange={(e)=>setSort(e.target.value)}>
        <option value="">Default</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
    </div>

  </div>
)}


       <div className="row pb-5">
        {/* Duplicate column according to products */}
        {
           productsShow.length>0 ?
           visibleProductArray.map(product=>(

             <div key={product?.id} className="col-6 col-md-4 col-lg-3 mb-4 d-flex">

            {/*cards */}
      <Card className='shadow p-2 w-100 h-100' >
      <Card.Img style={{height:'200px',width:'100%',objectFit:'contain'}} variant="top" src={product?.thumbnail}  />
      <Card.Body className='text-center d-flex flex-column  '>
        <Card.Title>{product?.title}</Card.Title>
        <Link to={`/products/${product?.id}`} className='btn btn-primary mt-auto w-50 mx-auto'>View More</Link>
       </Card.Body>
      </Card>

        </div>
           ))
          
        :

        <div className='fw-bolder'>No products </div>
           }
      </div>
     </>
     }
   
    {!home && (
      <div className='text-center my-5 fs-2 fw-bolder'>
      <button onClick={navigatePrevtPage } className='btn'><FontAwesomeIcon icon={faBackward} /> </button>
      {currentPage} of {totalPages}
      <button onClick={navigateNextPage} className='btn'><FontAwesomeIcon icon={faForward} /> </button>
     </div>
    )}
    </div>
    </>
  )
}

export default Products

