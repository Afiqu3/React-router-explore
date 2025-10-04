import React, { useState } from "react";
import Navbar from "../Components/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer/Footer";
import LoadingSpinner from "../Components/LoadingSpinner/LoadingSpinner";
import { CartContext } from "../Provider/CartContext";


const RootLayout = () => {
  const [cart, setCart] = useState([]);
  const navigation = useNavigation();
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <Navbar></Navbar>
      {navigation.state === "loading" ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <main className="min-h-[calc(100vh-407px)]">
          <Outlet></Outlet>
        </main>
      )}
      <Footer></Footer>
    </CartContext.Provider>
  );
};

export default RootLayout;
