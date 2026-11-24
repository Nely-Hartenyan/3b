import { Routes, Route } from "react-router";
import { useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";

function App() {
   const [cart, setCart] = useState([]); 
  
  
    function addToCart(product) {
      setCart(prevCart => [
        ...prevCart,
        product
      ]);
    }
  return (
    <Routes>
      <Route path="/" element={<Home cart={cart} addToCart={addToCart}/>} />
      <Route path="/about" element={<About cart={cart} />} />
    </Routes>
  );
}

export default App;