import { Routes, Route } from "react-router";
import { useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import DashboardLayout from './components/DashboardLayout'
import ProductDetails from "./components/ProductDetails ";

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
      <Route
        path="/dashboard"
        element={<DashboardLayout />}
      >
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="/products/:productId" element={<ProductDetails/>}/>
    </Routes>
  );
}

export default App;