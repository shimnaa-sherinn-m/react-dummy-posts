// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// function App() {
//   const [cart, setCart] = useState([])

//   useEffect(() => {
//     axios.get('https://dummyjson.com/carts')
//       .then((res) => {
//         console.log(res.data.carts)
//         setCart(res.data.carts)
//       })
//       .catch((err) => {
//         console.log(err)
//       })
//   }, [])

//   return (
//     <div>
//       {cart.map((c, i) => (
//         <div key={i}>
//           <h2>Cart ID: {c.id}</h2>
          
//           <h3>Total: {c.total}</h3>
//           <h4>Discounted Total: {c.discountedTotal}</h4>
//           <h4>Total Products: {c.totalProducts}</h4>
//           <h4>Total Quantity: {c.totalQuantity}</h4>

//           <hr />

         
//           {c.products.map((p, j) => (
//             <div key={j}>
//               <p>{p.title}</p>
//               <p>Price: {p.price}</p>
//               <p>Quantity: {p.quantity}</p>
//               <p>Total: {p.total}</p>
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
//   )
// }

// export default App

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     axios.get("https://dummyjson.com/carts/1")
//       .then(res => {
//         setCart(res.data.products);  // only products from cart
//       })
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div>
//       <h1>Cart Items</h1>

//       <table border="1" cellPadding="10">
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Price</th>
//             <th>Qty</th>
//             <th>Total</th>
//             <th>Discounted Price</th>
//           </tr>
//         </thead>

//         <tbody>
//           {cart.map((item, i) => (
//             <tr key={i}>
//               <td>{item.title}</td>
//               <td>${item.price}</td>
//               <td>{item.quantity}</td>
//               <td>${item.total}</td>
//               <td>${item.discountedPrice}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;
// {cart.map((item, i) => (
//   <div key={i} style={{border:"1px solid black", padding:"10px", margin:"10px"}}>
//     <h2>{item.title}</h2>
//     <p>Price: ${item.price}</p>
//     <p>Quantity: {item.quantity}</p>
//     <p>Total: ${item.total}</p>
//     <p>Discounted: ${item.discountedPrice}</p>
//   </div>
// ))}
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     axios.get("https://dummyjson.com/carts/1")
//       .then(res => {
//         setCartItems(res.data.products); 
        
//       })
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Cart Products</h1>

//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {cartItems.map((item, i) => (
//           <div
//             key={i}
//             style={{
//               width: "250px",
//               border: "1px solid #ccc",
//               borderRadius: "8px",
//               padding: "15px",
//               boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
//             }}
//           >
//             <img
//               src={item.thumbnail}
//               alt={item.title}
//               style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }}
//             />

//             <h3>{item.title}</h3>
//             <p><b>Price:</b> ${item.price}</p>
//             <p><b>Quantity:</b> {item.quantity}</p>
//             <p><b>Total:</b> ${item.total}</p>
//             <p><b>Discounted:</b> ${item.discountedPrice}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios.get("https://dummyjson.com/posts")
//       .then(res => {
//         setPosts(res.data.posts); // posts array
//       })
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Posts</h1>

//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {posts.map((post, i) => (
//           <div
//             key={i}
//             style={{
//               width: "300px",
//               border: "1px solid #ccc",
//               borderRadius: "8px",
//               padding: "15px",
//               boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
//             }}
//           >
//             <h2>{post.title}</h2>

//             <p>{post.body}</p>

//             <p><b>Tags:</b> {post.tags.join(", ")}</p>

//             <p><b>Reactions:</b> 👍 {post.reactions}</p>

//             <p><b>User ID:</b> {post.userId}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [state, setState] = useState([])

  useEffect(() => {
    axios.get('https://dummyjson.com/posts')
      .then((res) => {
        console.log(res.data.posts);
        setState(res.data.posts)
      })
      .catch((err) => {
        console.log(err);
      })
  }, [])

  return (
    <div>
      <>
        {state.map((dt, i) => (
          <div key={i}>
            <h1>{dt.title}</h1>
            <p>{dt.body}</p>
            {/* <h4>Reactions: {JSON.stringify(dt.reactions)}</h4> */}
            <h4>Reactions:</h4>

      {Object.entries(dt.reactions).map(([k, v]) => (
        <li key={k}>{k}: {v}</li>
      ))}
  
            <p>Tags: {dt.tags.join(", ")}</p>
          
          </div>
        ))}
      </>
    </div>
  )
}

export default App
