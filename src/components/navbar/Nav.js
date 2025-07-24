import React, { useState, useEffect } from "react";
import "./style.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import img from "../images/ong.png";

const Nav = () => {
  // const token = localStorage.getItem("Data");

  return (
    <div>
      <nav className="navbar navbar-expand-lg ">
        <div className="container-fluid">
        <Link to="/" className="nav-link text-dark fw-bolder">

          <button
            className="navbar-toggler"
            type="button"
            data-mdb-toggle="collapse"
            data-mdb-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            >
            <i className="fas fa-bars text-light"></i>
          </button>
            </Link>
          <div className="collapse navbar-collapse " id="navbarNav">
            <ul className="navbar-nav ">
              <li className="nav-item">
                <Link to="/" className="nav-link text-dark fw-bolder">
                  <img src={img} className="logo" width={40} height={40} />
                  امید
                </Link>
                <Link to="/Card">
            <button type="button" className="btn btn-info text-white  px-5 ">
              ورود
            </button>
          </Link>
              </li>


            </ul>
          </div>


              <Link to="/Dashboard">
                <button type="button" className="btn btn-info text-white  px-5 ">
                  داشبورد
                </button>
              </Link>

              <Link to="/LogPage">
                <button type="button" className="btn btn-info text-white  px-5 ">
                  ورود
                </button>
              </Link>


        </div>
        <div>
          <Link to="/Card">
            <button type="button" className="btn btn-info text-white  px-5 ">
              سبد
            </button>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
