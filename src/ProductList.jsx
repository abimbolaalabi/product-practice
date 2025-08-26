import React from 'react'
import "./ProductList.css"
const ProductList = ({product}) => {
  return (
    <div>
       <div className='productWrapper'>
        <img src={product.image} alt="" />
        <p>Title: {product.title}</p>
        <p>Model: {product.model}</p>
        <p> Price: ${product.price}</p>
        <p>brand: {product.brand}</p>
       </div>
    </div>
  )
}

export default ProductList
