import React from "react";
import Navbar from "react-bootstrap/Navbar";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LanguageIcon from "@mui/icons-material/Language";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export default function Topbar() {
  return (
    <>
      <Navbar.Brand className="header" fixed="top" href="">
        <div href="">
          <img
            alt="#"
            src="klipartz.com.png"
            width="50"
            height="30"
            className="d-inline-block align-top"
          />{" "}
          Reshop
        </div>
        <div className="leftTopbar ">
          <div class="input-group ">
            <input
              type="text"
              placeholder="جست‌ و‌جو کنید ..."
              class="form-control rounded-end rounded-0 p-0 px-2"
              aria-label="Example text with two button addons"
            ></input>
            <button
              class="btn btn-outline-secondary text-white rounded-start rounded-0 btn-violet p-0 px-2 z-0"
              type="button"
            >
              جست‌ وجو
            </button>
          </div>

          <div href="">
            <a href="">
              <NotificationsNoneIcon className="btn-violet text-white rounded-1 p-1" />
            </a>
            <span className="TopIconBadge">2</span>
          </div>
          <div href="">
            <a href="">
              <LightModeIcon className="btn-violet text-white rounded-1 p-1" />
            </a>
            <span className="TopIconBadge">2</span>
          </div>
        </div>
      </Navbar.Brand>
    </>
  );
}
