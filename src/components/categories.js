import React from "react";

export default function categories(prop) {
  const list = prop.data;
  console.log(list);
  console.log(prop);

  const id = prop;
  console.log(prop.prop);
  console.log(prop.cate);
  console.log(prop.data);

  return (
    <div className="cartContainer">
      <hr />
      {prop.data.map((title) => (
        <div className="cart">
          <img id="item" src="/item.jpg" alt="" />
          {title.name}
          <br />
          <br />
          {title.price} $
        </div>
      ))}
    </div>
  );
}
