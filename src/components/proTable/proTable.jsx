import React from "react";
import AnotherComponent from "../AnotherComponent";
import AnotherDetails from "../AnotherDetails";
import AcceptModal from "../acceptModal";
import DetailsModal from "../DetailsModal";
import AnotherUpdate from "../AnotherUpdate";
import UpdateModal from "../UpdateModal";

export default function ProTable({ pro: pros = [], td = [] }) {
  // Debugging (remove in production)
  if (process.env.NODE_ENV === "development") {
    console.log("Table data:", pros);
  }

  // Early return for empty states
  if (!pros.length) {
    return <div>No data available.</div>;
  }

  // Helper function to render cell content
  const renderCell = (value) => {
    if (value.username) {
      return (
        <>
          <td>{value.fullname}</td>
          <td>{value.username}</td>

          <td>{value.password}</td>
          <td>{value.phone_number}</td>
          <td>{value.email}</td>
        </>
      );
    }

    if (value.comment) {
      return (
        <>
          <td>{value.name}</td>
          <td>{value.product}</td>
          <AnotherDetails
            msg="مشاهده کامنت"
            td1={["اسم", "دسته بندی", "موجودی"]}
            comment={[value.comment]}
          />
          <DetailsModal />
          <td>{value.date}</td>
          <td>{value.time}</td>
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

  // Helper function to render actions
  const renderActions = (value) => {
    return (
      <td className="d-flex flex-row justify-content-between mx-2">
        <AcceptModal />
        <DetailsModal />
        <UpdateModal id={value.id} />

        {value.img && (
          <AnotherDetails
            msg="جزییات"
            td1={["اسم", "دسته بندی", "موجودی"]}
            td2={[value]}
          />
        )}
        {value.username && (
          <AnotherDetails
            msg="جزییات"
            td1={["اسم", "دسته بندی", "موجودی"]}
            td2={[value]}
          />
        )}
        {value.img ? (
          <AnotherComponent msg="حذف" id={value.id} comment={"products"} />
        ) : null}
        {value.comment ? (
          <AnotherComponent msg="حذف" id={value.id} comment={"comments"} />
        ) : null}
        {value.username ? (
          <AnotherComponent msg="حذف" id={value.id} comment={"userlist"} />
        ) : null}
        <AnotherUpdate msg="ویرایش" td2={[value]} id={value.id} />
        {value.comment && (
          <>
            <AnotherUpdate msg="پاسخ" td2={[value]} id={value.id} />
            <AnotherUpdate msg="تایید" td2={[value]} id={value.id} />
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
