import React, { useEffect, useState } from "react";

import pros from "../datas";
import Categories from "./categories";

export default function Product() {
  const [userId, setUserData] = useState(pros);
  const [activeTag, setTag] = useState("all");

  const categories = new Set();
  pros.map((value) => {
    categories.add(value.title);
  });

  let newList = Array.from(categories);

  console.log(categories);
  useEffect(() => {}, []);

  console.log(userId);

  return (
    <>
    <br />
      <h1 className="allP">All products</h1>
      <br />
      <div className="list">
        {userId.map((title) => (
          <>
          <br />
          <br />
            <h3>{title.title}</h3>
            <br />
            <Categories data={userId} {...title}></Categories>
          </>
        ))}
      </div>
    </>
  );
}
