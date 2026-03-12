import React from 'react'

function Product({name, price, image, instock}) {
  return (
    <div className="product-card">
    <img src ={image} alt={name} className="product-image" />
    <h2>{name}</h2>
    <p>price: ${price}</p>
    {/* conditional rendering */}
    {instock ? (
        <p className="in-stock">In Stock</p>
    ):(
    <p className="out-of-stock">OUT of Stock</p>
    )}
    </div>
  );
}

export default Product;
