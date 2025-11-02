"use client";
import React from 'react';
import { useEffect,useState } from 'react'; 

 
function CartPage() {
  const [cartItems, setCartItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cartItems")) || [];

        setCartItems(items);
        const total = items.reduce((sum, item) => sum + item.price, 0);
        setTotalPrice(total);
    }, []);
      
    const removeFromCart = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cartItems', JSON.stringify(updatedCart));
        const total = updatedCart.reduce((sum, item) => sum + item.price, 0);
        setTotalPrice(total);
    };
     return(
    <div style={{padding:"20px"}}>
      <center><h1 >Your Cart</h1></center>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
            <ul>
                {cartItems.map(item => (
                    <li key={item.id} style={{marginBottom:"10px"}}>
                        <img src={item.img} alt={item.name} style={{width:"100px",height:"100px"}}/>
                        <span style={{marginLeft:"10px"}}>{item.name} - ${item.price}</span>
                        <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{marginLeft:"10px",padding:"5px",backgroundColor:"red",color:"white",border:"none",borderRadius:"5px"}}>
                          Remove
                        </button>
                    </li>
                ))}
            </ul>
            <h2>Total: ${totalPrice}</h2>
        </div>
      )}
    </div>

     )
}
export default CartPage;


