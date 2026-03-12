import React from "react";
import Product from "./components/Product";
import "./components/Style.css";


function App() {
  return (
    <div className="app">
      <h1>Product Store</h1>

      <div className="product-container">
        <Product
          name="Wireless Headphones"
          price={99.99}
          image="https://th.bing.com/th/id/OIP.pgzU33CxcqL3NvDutVnJTgHaI0?w=159&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          inStock={true}
        />

        <Product
          name="Smart Watch"
          price={149.99}
          image="https://th.bing.com/th/id/OIP.XYAN281qy0ja7XvNniLUHwHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          inStock={false}
        />

        <Product
          name="Bluetooth Speaker"
          price={79.99}
          image="https://th.bing.com/th/id/OIP.PQ0WWBQh64dNFIOxmyKhpgHaJO?w=159&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          inStock={true}
        />
      </div>
    </div>
  );
}

export default App;
// import React, {useState} from "react";
// function Header(props){
//   return <h2>welcome, {props.username}</h2>
// }
// //Conditional Rendering
// function App() {
//   const [isLoggedIn, setIsLoggedIn]= useState(false);
//   const loginHandler =()=>{
//     setIsLoggedIn(true);
//   };
//   const logoutHandler= ()=>{
//     setIsLoggedIn(false);
//   };

//   return (
//     <div className="container">
//       <h1>Simple Login Page</h1>
//       {isLoggedIn ? (
//         <>
//         <Header username='yamuna'/>
//         <button onclick ={logoutHandler}>Logout</button>
//         </>
//       ):(
//         <>
//         <p>Please login to continue</p>
//         <button onClick={loginHandler}>Login</button>
//         </>
//       )}
      
//     </div>
//   )
// }

// export default App;


