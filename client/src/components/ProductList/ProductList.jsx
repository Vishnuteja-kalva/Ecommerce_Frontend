// import {useState,useEffect} from 'react';
// import axios from 'axios';
// import {Link} from 'react-router-dom'
// import './ProductList.css';

// export function ProductList(props){
    
//     useEffect(()=>{
//         const fetchDisplay = async()=>{
//             try{
//                 const res = await axios.get('http://127.0.0.1:8000/books/');
//                 props.setProducts(res.data);

//             }
//             catch(err){
//                 console.error(err);
//             }
            
//         }
//         fetchDisplay();
//     },[props.products])
//     return(<>
//     <h1>Product List</h1>
//     <div>
//         <h3> Welcome , {props.userLogged}</h3>
//         <Link to = "/cart" style = {{textDecoration : "none"}}><h3>Move to Cart Page {props.cartItems.length === 0 ? <></> :
//           <sup><span style = {{color : "red" }}> ({props.cartItems.length}) </span></sup>
//         }</h3></Link>
        
//       </div>
//     <div className = 'ProductList'>
//     {
//         props.products.map((item) =>{
//             return(
//                 <div className = 'Product'>
//                     <h3>{item.book_name}</h3>
//                     <p>{item.book_description}</p>
//                     <h3><mark>{item.book_price}</mark></h3>
//                     <button onClick = {async (e)=>{
//                         const cartItem = {
//                             user_name : props.userLogged,
//                             cart_itemName : item.book_name,
//                             cart_itemPrice : item.book_price,
//                             cart_itemDes : item.book_description
//                         }
//                         console.log("Sending cart item:", cartItem);
//                         try{
//                             const response = await axios.post('http://127.0.0.1:8000/cart/',cartItem);
//                         }
//                         catch(err){
//                             console.error(err);
//                         }
                        
//                     }}>Add To Cart</button>
//                 </div>
//             )
//         })
//     }
//     </div>
//     </>)
// }

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link , useNavigate} from 'react-router-dom';
import './ProductList.css';

export function ProductList(props) {
    
    useEffect(() => {
        const fetchDisplay = async () => {
            try {
                const res = await axios.get('https://ecommerce-kvt.onrender.com/books/');
                props.setProducts(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDisplay();
    }, [props.products]);
 
    return (
        <div className="productlist-container">
            <div className="productlist-header">
                <h1 className="productlist-title">Product Catalog</h1>
                
                <div className="productlist-nav">
                    <div className="welcome-text">
                       Ready to shop, {props.userLogged} ?
                    </div>
                    <Link to="/cart" className="cart-link">
                        <h3>
                            Cart Items 
                            {props.cartItems.length > 0 && (
                                <sup>
                                    <span className="cart-badge"> ({props.cartItems.length})</span>
                                </sup>
                            )}
                        </h3>
                    </Link>
                </div>
            </div>

            <div className="ProductList">
                {props.products.map((item, index) => {
                    return (
                        <div className="Product" key={index}>
                            <h3>{item.book_name}</h3>
                            <p>{item.book_description}</p>
                            <h3><mark>₹{item.book_price}</mark></h3>
                            <button onClick={async (e) => {
                                const cartItem = {
                                    user_name: props.userLogged,
                                    cart_itemName: item.book_name,
                                    cart_itemPrice: item.book_price,
                                    cart_itemDes: item.book_description
                                };
                                console.log("Sending cart item:", cartItem);
                                try {
                                    const response = await axios.post('https://ecommerce-kvt.onrender.com/cart/', cartItem);
                                    
                                } catch (err) {
                                    console.error(err);
                                }
                            }}>
                                Add To Cart
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}