import React, { useState, useContext, createContext } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Product from "./components/Product";
import Toast from "./components/toast";
import Sidebar from "./components/sidebar";
import productContext from "./context/productContext";

function App() {
  const [isToastOn, setToastOn] = useState(false);
  const [isModalOn, setModalOn] = useState(false);
  const [cartItem, setCartItem] = useState([]);

  return (
    <div className="app">
      <productContext.Provider
        value={{
          isToastOn,
          setToastOn,
          isModalOn,
          setModalOn,
          cartItem,
          setCartItem,
        }}
      >
        <Header />
        <Product />
        <Sidebar />
        <Toast />
      </productContext.Provider>
    </div>
  );
}

export default App;
