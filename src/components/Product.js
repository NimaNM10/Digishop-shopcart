import React, { useEffect, useState } from "react";
import { pro } from "../datas";
import Categories from "./categories";

export default function Product() {
  const [userId, setUserData] = useState(pro);
  const [activeTag, setTag] = useState("all");

  const categories = new Set();
  pro.map((value) => {
    categories.add(value.title);
  });

  let newList = Array.from(categories);

  useEffect(() => {}, []);

  return (
    <>
      <h1 className="allP">All products</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>عکس</th>
              <th>اسم</th>
              <th>قیمت</th>
              <th>موجودی</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {userId.map((product) => (
              <tr key={product.id}>
                <td>
                  {/* Replace with actual image if available */}
                  <div className="product-image-placeholder">Image</div>
                </td>
                <td>{product.name}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.Sales}</td>
                {/* <Categories data={userId} {...product}></Categories> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
