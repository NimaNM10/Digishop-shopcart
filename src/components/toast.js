import react, { setState, useContext } from "react";
import productContext from "../context/productContext";

export default function toast() {
  const contextData = useContext(productContext);

  const timer = setTimeout(() => {
    contextData.setToastOn(false);
  }, 5000);

  return (
    <div
      class={`toast  position-fixed bottom-0 end-0 m-3 bg-primary show${
        contextData.isToastOn ? "" : "disable"
      }`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="toast-header">
        <strong class="me-auto text-dark">Success! Added to your cart</strong>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="toast"
          aria-label="Close"
        ></button>
      </div>
    </div>
  );
}
