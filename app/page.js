"use client";

import React from 'react';
import Link from 'next/link';

function HomePage() {
  const menu= [
    {id:1,name:"pizza",price:200,img:"https://b.zmtcdn.com/data/pictures/chains/3/18022643/ce0341e58cf96f163101b4dff77ed938.jpg?fit=around|960:500&crop=960:500;*,*"},
    {id:2,name:"burger",price:100,img:"https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg"},
    {id:3,name:"pasta",price:150,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtGxJQNLQ_tpfDqgGfFpEARarc7qNGTDVEYg&s"},
    {id:4,name:"salad",price:120,img:"https://www.simplyrecipes.com/thmb/KFI2R9ZgZag1tUPFKXgTBEoblIg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/SImply-Recipes-Grilled-Chicken-Greek-Salad-LEAD-2-f4854b96ee4d4da08d8155de3c7454b8.jpg"},
    {id:5,name:"sushi",price:300,img:"https://www.elizabethskitchendiary.co.uk/wp-content/uploads/2017/02/Smoked-Salmon-and-Avocado-Sushi-2-1.jpg"},
    {id:6,name:"steak",price:400,img:"https://justcook.butcherbox.com/wp-content/uploads/2019/11/Perfect-Pan-Seared-Ribeye-Steak-1.jpg"},
    {id:7,name:"sandwich",price:90,img:"https://plantedinthekitchen.com/wp-content/uploads/2021/11/Veggie-Sandwich-1.jpg"},
    {id:8,name:"fries",price:80,img:"https://www.simplyrecipes.com/thmb/HVRU2qZsEtdyE3MsWXKEJB3Bch8=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/Simply-Recipes-Crispy-French-Fries-LEAD-01-fa6a74d4412a41348e68d17ac200dc7f.jpg"},
    {id:9,name:"ice cream",price:70,img:"https://www.nestleprofessional.in/sites/default/files/2024-10/Coconut-Ice-cream-756x471_5_11zon.jpg"},
    {id:10,name:"taco",price:110,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEhqk5cA7Wt2k7w4RFIdi97vrRAXDVNbhgsQ&s"},
  ];
  const [open, setOpen] = React.useState(false);
  const addToCart = (item) => {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    cartItems.push(item);
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    alert("Added to cart: " + item.name);
  };
  return (
    <div>
      
      
      <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        style={{ fontSize: '24px', cursor: 'pointer' }}
        onClick={() => setOpen(!open)}
      >
        ☰ Menu
      </div>
      <div  style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px', borderBottom: '1px solid #ddd',alignItems: 'center',gap:"10px" }}
      onMouseEnter={(e) => (e.target.style.color = "black")}
        onMouseLeave={(e) => (e.target.style.color = "#444")}
      >
        <nav>
          <Link href="/cart" style={{ marginLeft: '20px', textDecoration: 'none', color: 'black' }}>🛒 Cart</Link>
        </nav>
      </div>

      {open && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            backgroundColor: 'white',
            border: '1px solid #ddd',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            borderRadius: '6px',
            minWidth: '120px',
            zIndex: 1000,
          }}
        >
          <a href="/about" style={linkStyle}>About Us</a>
          <a href="/contact" style={linkStyle}>Contact Us</a>
        </div>
      )}
    </div>
      
      

    <h1>🍴 Welcome to SemiRestu – Taste the Joy!</h1>
<h2 style={{color:"green"}}>Your Friendly Neighborhood Pizza & Salad Haven in Mangalore
Located in the heart of Mangalore, SemiRestu is your go-to spot for delicious pizzas and fresh salads made with love and the best ingredients. Whether you’re craving a cheesy slice or a light, healthy bowl, we’ve got something special for everyone.

At SemiRestu, we believe good food brings people together — so come, relax, and enjoy great taste, cozy vibes, and friendly service.</h2>

      <div style={{padding:"40px",maxWidth:"500px",margin:"auto",textAlign:"center",borderRadius:"10px"}}>
      

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "230px",
          marginTop: "30px",
        }}
      >

        {menu.map(item=>(
          <div key={item.id} style={{border:"1px solid #ccc",margin:"10px",padding:"10px",width:"200px"}}>
            <img src={item.img} alt={item.name} style={{width:"100%",padding:"10px",boarderRadius:"10px",height:"180px",objectfit:"cover" }}/>
            <h3>{item.name}</h3>
            <p>Price: ${item.price}</p>

            <button 
            onClick={() => addToCart(item) }
            style={{padding:"10px",
            backgroundColor:"green",
            color:"white",
            border:"1px solid green",
            borderRadius:"5px",
            cursor:"pointer"}}>
              Add to Cart
              
             
              </button> 
             
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

const linkStyle = {
  display: 'block',
  padding: '10px',
  textDecoration: 'none',
  color: '#000',
  backgroundColor: '#fff',
};

export default HomePage;