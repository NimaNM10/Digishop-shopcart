import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";
// import './styles.css';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
// import {ModalContext, ModalDeleteContext} from "./context/modalContext";
import { ModalProvider } from "./context/modalContext";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <ModalProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ModalProvider>
 </StrictMode>
);
