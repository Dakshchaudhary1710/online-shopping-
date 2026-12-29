import React from "react";
import {useState, useEffect} from "react";
import "./header.css";
import "./HomePage.css";
import { products  } from "../assets/data/products";
import type { product } from "../assets/data/products";



interface AddToCartProps{
  product:product;
  onAddToCart:(product:product)=>void
}

export interface cartItem{
  id:string,
  quantity:number
}




function AddToCart({product ,onAddToCart}:AddToCartProps){
  const[text,setText]=React.useState<string>("add to cart");
  return (
    <button
       className="add-to-cart-button button-primary"
       onClick={()=>{
        setText("Added");
        onAddToCart(product);
       
       }}
    >

      {text}
    </button>
  )
}

export function HomePage() {
  
const [cart , setCart]=React.useState<cartItem[]>([]);
React.useEffect(()=>{
  localStorage.setItem("cart",JSON.stringify(cart));
},[cart]);
 


function handleAddToCart(product:product):void{
  console.log(product.id)
  setCart(prevCart =>{
  const existingITem=prevCart.find(item=>item.id===product.id);
  if(existingITem) {
    return prevCart.map(item=> 
      item.id==product.id ?{
       ...item,quantity:item.quantity+1
      }:item
    );
  }
  else {
   return [...prevCart,{id:product.id,quantity:1}];
  }

  });
  }

  
  
  return (
    
    <>
      <title>ecommerce </title>
      <div className="header">
        <div className="left-section">
          <a href="/" className="header-link">
            <img className="logo" src="images/logo-white.png" />
            <img className="mobile-logo" src="images/mobile-logo-white.png" />
          </a>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" />

          <button className="search-button">
            <img className="search-icon" src="images/icons/search-icon.png" />
          </button>
        </div>

        <div className="right-section">
          <a className="orders-link header-link" href="/orders">
            <span className="orders-text">Orders</span>
          </a>

          <a className="cart-link header-link" href="/checkout">
            <img className="cart-icon" src="images/icons/cart-icon.png" />
            <div className="cart-quantity">
                {cart.reduce((total, item) => total + item.quantity, 0)}

            </div>
            <div className="cart-text">Cart</div>
          </a>
        </div>
      </div>

      <div className="home-page">
        <div className="products-grid">
         {products.map((product)=>(
          <div className="product-container" key={product.id}>
            <div className="product-image-container">
              <img
                className="product-image"
                src={product.image}
              />
            </div>

            <div className="product-name limit-text-to-2-lines">
             {product.name}
            </div>

            <div className="product-rating-container">
              <img
                className="product-rating-stars"
                src="images/ratings/rating-45.png"
              />
              <div className="product-rating-count link-primary">87</div>
            </div>

            <div className="product-price">{(product.priceCents/10.)}</div>

            <div className="product-quantity-container">
              <select>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart">
              <img src="images/icons/checkmark.png" />
              Added
            </div>
            <AddToCart key={product.id} product={product} onAddToCart={handleAddToCart} />
          </div>
        ))}
        </div>
      </div>
    </>
  );

}