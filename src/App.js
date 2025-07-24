import React, { useContext, createContext } from "react";

import "./App.css";

import { LineChart, Line } from "recharts";
import Topbar from "./components/Topbar/Topbar";
import Sidebar from "./components/Sidebar/Sidebar";
import routes from "./routes";
import { BrowserRouter, useRoutes } from "react-router-dom";
import AnotherComponent from "./components/AnotherComponent";

import AcceptModal from "./components/acceptModal";
import ProTable from "./components/proTable/proTable";

export default function App() {
  // const router = useRoutes(routes);

  // const route = useRoutes(routes);
  const Routes = () => useRoutes(routes);
  // const ModalDeleteContext = createContext("disable");
  console.log("ModalDeleteContext");
  // console.log(ModalDeleteContext);

  return (
    <>
      <div className="mainCon">
        {/* <ModalDeleteContext.Provider> */}
        <div className="nosidebar">
          <Topbar param={"123s"} />
          <Routes />
        </div>
        <Sidebar />
        {/* <DeleteModal /> */}
        {/* <AcceptModal />
        <AnotherComponent /> */}
        {/* <ProTable /> */}
        {/* </ModalDeleteContext.Provider> */}
      </div>
    </>
  );
}
