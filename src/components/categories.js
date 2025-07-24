import React, { useContext } from "react";
import productContext from "../context/productContext";

export default function Categories(props) {
  const { cartItem, setCartItem } = useContext(productContext);
  const { toastOn, setToastOn } = useContext(productContext);

  const cartCreator = (item) => {
    const isExist = cartItem.some((value) => value.name === item.name);

    if (!isExist) {
      // If the item doesn't exist in the cart, add it
      const newItem = {
        id: cartItem.length + 1,
        title: item.title,
        name: item.name,
        price: item.price,
        count: 1,
      };
      setCartItem((prev) => [...prev, newItem]);
    } else {
      // If the item exists, increment its count
      const updatedCart = cartItem.map((bag) =>
        bag.name === item.name ? { ...bag, count: bag.count + 1 } : bag
      );
      setCartItem(updatedCart);
    }
  };

  return (
    <div className="cartContainer  px-5">
      <hr />
      {props.infos.map((item) => (
        <div key={item.id} className="card p-3 mb-3 mx-3 w-25 d-inline-block shadow">
          <img
            src={item.image || "/item.jpg"}
            alt={item.name}
            className="card-img"
          />
          <p className="card-title">{item.name}</p>
          <span className="btn btn-dark px-4">{item.price}$</span>
          <br />
          <br />
          <button
            className="btn btn-danger px-5"
            onClick={() => {
              setCartItem((prev) => [...prev]); // Ensure state updates correctly
              cartCreator(item);
              setToastOn(true);
            }}
          >
            Add To Cart
          </button>
          <br />
          <br />
          <button className="btn btn-light px-4 border border-2 border-dark">
            More Information
          </button>
          <br />
          <br />
          <span className="btn btn-dark">Stock: {item.id}</span>
        </div>
      ))}
    </div>
  );
}
