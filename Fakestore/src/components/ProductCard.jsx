import React from "react";
import {Link} from "react-router-dom";

export default function ProductCard({ id, title, price, image }){
  return(
    <Link to={`/products/${id}`} className="card">
      <img src={image} alt={title} className="thumb" />
      <h2 className="title">{title}</h2>
      <p className="price">R{price.toFixed(2)}</p>
    </Link>
  )
}