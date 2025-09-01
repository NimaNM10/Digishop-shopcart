import react, { useContext } from "react";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import productContext from "../context/productContext";

export default function sidebar() {
  const contextData = useContext(productContext);

  // const counting = () => {
  //  let num = contextData.cartItem.filter(value => (
  //   value ==
  //  ))
  // }
  return (
    <div className={`${contextData.isModalOn ? "" : "disable"}`}>
      <div class={`modal-content position-fixed w-25 bottom-0 end-0`}>
        <div class="modal-header mb-5">
          <h1 class="modal-title fs-4" id="exampleModalXlLabel">
            <ShoppingBasketIcon
              className="text-dark m-2	"
              sx={{ fontSize: 30 }}
            />Cart
          </h1>
          <button
            onClick={() => {
              contextData.setModalOn(false);
            }}
            type="button"
            class="btn-close position-absolute top-0 end-0 m-3"
            data-bs-dismiss=""
          ></button>
        </div>
        <div class="modal-body mt-5">
          {contextData.cartItem.length >= 0
            ? contextData.cartItem.map((title) => (
                <div className="card p-3 mb-3 mx-3 d-inline-block shadow">
                  <img src="/item.jpg" alt="" className="card-img" />
                  <p className="card-title">{title.name}</p>
                  <span className="btn btn-dark px-4">{title.price}$</span>
                  <br />
                  <br />
                  <button
                    className="btn btn-danger px-5"
                  >
                    Buy
                  </button>
                  <br />
                  <br />
                  <button className="btn btn-light px-4 border border-2 border-dark">
                    More Information
                  </button>
                  <br />
                  <br />

                  <span className="btn btn-dark ">Number : {title.count}</span>
                </div>
              ))
            : ""}
        </div>
      </div>
    </div>
  );
}
