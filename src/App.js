import React, { useContext, createContext } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import List from "./components/list";

function App() {
  return (
    <div className="app">
      <Header></Header>
      <List></List>
      {/* <BrowserRouter>

      </BrowserRouter> */}
    </div>
  );
}

export default App;
