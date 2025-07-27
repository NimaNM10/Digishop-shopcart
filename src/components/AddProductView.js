import React from "react";
import ProTable from "../../src/components/proTable/proTable";
import "../../src/App.css";
import ApiAdding from "../../src/components/AddData";
import LoadingSpinner from "./LoadingCss/LoadingSpinner";

const persianPlaceholders = {
  name: "اسم محصول را وارد کنید",
  price: "قیمت محصول را وارد کنید",
  in_stock: "موجودی محصول را وارد کنید",
  img: "آدرس عکس محصول را وارد کنید",
  popularity: "میزان محبوبیت محصول را وارد کنید",
  sales: "میزان فروش محصول را وارد کنید",
  colors: "تعداد رنگ بندی محصول را وارد کنید",
};

export default function AddProductView({
  isLoading,
  apiData,
  formData,
  onInputChange,
  onClearForm,
  headerTr,
  addLayout = true, // Default to true if not provided
}) {
  if (isLoading) {
    return (
      <div>
        {isLoading ? <LoadingSpinner /> : <div>Your loaded content here</div>}
      </div>
    );
  }
  return (
    <div className="homeCardCon">
      {addLayout && (
        <>
          <p className="fs-6 text-end">افزودن محصول جدید</p>
          <div className="card p-3">
            {Object.entries(formData).map(([key, value]) => (
              <input
                key={key}
                type="text"
                name={key}
                placeholder={persianPlaceholders[key]}
                className="form-control p-0 px-2 fs-6 inputProduct"
                value={value}
                onChange={onInputChange}
              />
            ))}
            {/* Pass onClearForm as a prop to ApiAdding */}
            <ApiAdding {...formData} onSuccess={onClearForm} />
          </div>
        </>
      )}

      {/* Only show the break and ProTable when addLayout is false */}

      <>
        <br />
        {/* Render ProTable only if apiData is valid */}
        {apiData && apiData.length > 0 && (
          <ProTable
            td={headerTr}
            td1={["ویرایش", "حذف", "جزییات"]}
            pro={apiData}
          />
        )}
      </>
    </div>
  );
}
