import React, { useEffect, useState } from "react";

import { foods } from "../datas";
import Categories from "./categories";

export default function list() {
  const [userId, setUserData] = useState(foods);
  const [activeTag, setTag] = useState("all");

  const categories = new Set();
  foods.map((value) => {
    categories.add(value.categories);
  });

  let newList = Array.from(categories);
  console.log(newList);
  useEffect(() => {
    console.log(userId);
    console.log(activeTag);
  }, [userId]);

  const categoriesChanger = (value) => {
    console.log(value);
    setUserData(foods.filter((item) => item.categories == value));
    setTag(value);
  };

  return (
    <>
      <div className="list">
        <a
          className={"title" + " " + ` ${activeTag == "all" ? "active" : ""}`}
          onClick={() => {
            setUserData(foods);
            setTag("all");
          }}
        >
          All
        </a>

        {newList.map((title) => (
          <>
            <a
              className={
                "title" + " " + `${title == activeTag ? "active" : ""}`
              }
              onClick={() => categoriesChanger(title)}
            >
              {title}
            </a>
            {/* <a>{title.categories}</a> */}
          </>
        ))}
      </div>
      <Categories prop={foods} cate={categories} data={userId}></Categories>
    </>
  );
}
