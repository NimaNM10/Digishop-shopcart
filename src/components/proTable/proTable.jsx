import React, { useState, useEffect } from "react";
import AnotherComponent from "../AnotherComponent";
import AnotherDetails from "../AnotherDetails";
import AcceptModal from "../acceptModal";
import DetailsModal from "../DetailsModal";
import AnotherUpdate from "../AnotherUpdate";
import UpdateModal from "../UpdateModal";
import { supabase } from "../../utils/supabaseClient";

const { supabaseUrl, supabaseKey } = supabase;

export default function ProTable({ pro: pros = [], td = [] }) {
  const [commentProducts, setCommentProducts] = useState({});

  // Fetch product data for all comments upfront
  useEffect(() => {
    const fetchCommentProducts = async () => {
      const commentIds = pros
        .filter((pro) => pro.comment && pro.id)
        .map((pro) => pro.id);

      if (commentIds.length > 0) {
        const { data, error } = await supabase
          .from("comments")
          .select(
            `
            id,
            products:productsID (name, img)
          `
          )
          .in("id", commentIds);

        if (!error) {
          const productsMap = {};
          data.forEach((item) => {
            productsMap[item.id] = item.products;
          });
          setCommentProducts(productsMap);
        }
      }
    };

    fetchCommentProducts();
  }, [pros]);

  // Helper function to render cell content
  const renderCell = (value) => {
    if (value.first_name) {
      return (
        <>
          <td>{value.first_name}</td>
          <td>{value.last_name}</td>
          <td>{value.password}</td>
          <td>{value.phone}</td>
          <td>{value.email}</td>
        </>
      );
    }

    if (value.comment) {
      const productData = commentProducts[value.id];

      return (
        <>
          <td>{value.name}</td>
          <td>
            {productData ? (
              <>{productData.name}</>
            ) : (
              value.product || "No product data"
            )}
          </td>
          <AnotherDetails
            msg="متن"
            td1={["اسم", "دسته بندی", "موجودی"]}
            comment={[value.comment]}
          />
          <DetailsModal />
          <td>{value.date}</td>
          <td>{value.hour}</td>
        </>
      );
    }

    return (
      <>
        <td className="proTableTd">
          <img
            style={{ maxWidth: "100%", minWidth: "10vw" }}
            src={value.img}
            alt=""
          />
        </td>
        <td className="proTableTd">{value.name}</td>
        <td className="proTableTd">{value.price}</td>
        <td className="proTableTd">{value.in_stock}</td>
      </>
    );
  };

  // Helper function to render actions with conditional UpdateModal
  const renderActions = (value) => {
    // Determine the data type
    const dataType = value.comment
      ? "comments"
      : value.last_name
      ? "users"
      : value.img
      ? "products"
      : null;

    return (
      <td className="d-flex flex-row justify-content-between mx-2">
        <AcceptModal />
        <DetailsModal />

        {/* Conditional UpdateModal with dynamic props */}
        {dataType && (
          <UpdateModal
            id={value.id}
            dataType={dataType}
            data={value}
            action={dataType === "comments" ? "reply" : "update"}
          />
        )}

        {/* Existing AnotherDetails components */}
        {(value.img || value.username) && (
          <AnotherDetails
            msg="جزییات"
            td1={["اسم", "دسته بندی", "موجودی"]}
            td2={[value]}
          />
        )}

        {/* Delete buttons based on data type */}
        {value.img && (
          <AnotherComponent msg="حذف" id={value.id} comment="products" />
        )}
        {value.comment && (
          <AnotherComponent msg="حذف" id={value.id} comment="comments" />
        )}
        {value.username && (
          <AnotherComponent msg="حذف" id={value.id} comment="userlist" />
        )}

        {/* Update buttons with dynamic props */}
        {/* <AnotherUpdate
          msg="ویرایش"
          td2={[value]}
          id={value.id}
          dataType={dataType}
        /> */}

        {/* Comment-specific actions */}
        {value.comment && (
          <>
            <AnotherUpdate
              msg="پاسخ"
              td2={[value]}
              id={value.id}
              dataType={dataType}
              action="reply"
            />
            <AnotherUpdate
              msg="تایید"
              td2={[value]}
              id={value.id}
              dataType={dataType}
              action="approve"
            />
          </>
        )}
      </td>
    );
  };

  return (
    <table className="tableComments bg-white rounded-2">
      <thead>
        <tr className="proTableTr h-25">
          {td.map((value, index) => (
            <th key={index} className="proTableTd py-3 pb-5">
              {value}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {pros.map((value, index) => (
          <tr key={index} className="proTableTr">
            {renderCell(value)}
            {renderActions(value)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}