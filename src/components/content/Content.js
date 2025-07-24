import React from "react";
import "./cntent.css";

function Content() {
  return (
    <div>
      <div className="p-5  bg-image content-container">
        <div className="mask">
          <div className="d-flex flex-column justify-content-center align-items-center ">
            <div className="text-white d-flex ">
              <h3 className="mb-3 text-light">محصولات</h3>
            </div>
            <div className="d-flex justify-content-end   w-25   padding">
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;
