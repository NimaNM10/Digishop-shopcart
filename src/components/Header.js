import React, { useContext } from "react";

import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import productContext from "../context/productContext";

export default function Header() {
  const setContext = useContext(productContext);

  return (
    <div className="header">
      <div className="headerLeft">
        <a href="#" className="headera" id="headerLogo">
          DIGISHOP
        </a>
        <a href="" className="headera">
          Home
        </a>
      </div>
      <div className="headerRight">
        <a
          onClick={(e) => {
            e.preventDefault();
            setContext.setModalOn(true);
          }}
          href=""
          className="headera"
        >
          <ShoppingBasketIcon />
          <span class="badge bg-white text-danger">{setContext.cartItem.length}</span>
        </a>
      </div>
    </div>
  );
}
