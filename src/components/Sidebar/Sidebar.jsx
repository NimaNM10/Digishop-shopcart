import React from "react";
import { useLocation, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

// Import icons
import HomeIcon from "@mui/icons-material/Home";
import StorefrontIcon from "@mui/icons-material/Storefront";
import MailIcon from "@mui/icons-material/Mail";
import PersonIcon from "@mui/icons-material/Person";
import OutlinedFlagIcon from "@mui/icons-material/OutlinedFlag";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

export default function Sidebar() {
  const location = useLocation();

  // Helper function to check if path is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <Container className="sidebarCon position-sticky end-0 w-15 p-0 vh-100">
      <div className="welcome-title">به داشبورد خود خوش آمدید</div>
      <hr className="sidebar-divider" />

      <Navbar className="navlinks flex-column p-0">
        <a
          href="/home"
          className={`title ${isActive("/home") ? "active" : ""}`}
        >
          <HomeIcon className="link-icon" />
          <span>صفحه اصلی</span>
        </a>

        <a
          href="/addProduct"
          className={`title ${isActive("/addProduct") ? "active" : ""}`}
        >
          <StorefrontIcon className="link-icon" />
          <span>محصولات</span>
        </a>

        <a
          href="/comments"
          className={`title ${isActive("/comments") ? "active" : ""}`}
        >
          <MailIcon className="link-icon" />
          <span>نظرات</span>
        </a>

        <a
          href="/userlist"
          className={`title ${isActive("/userlist") ? "active" : ""}`}
        >
          <PersonIcon className="link-icon" />
          <span>کاربران</span>
        </a>

        <a
          href="/newuser"
          className={`title ${isActive("/newuser") ? "active" : ""}`}
        >
          <OutlinedFlagIcon className="link-icon" />
          <span>سفارشات</span>
        </a>

        <a
          href="/discounts"
          className={`title ${isActive("/discounts") ? "active" : ""}`}
        >
          <AttachMoneyIcon className="link-icon" />
          <span>تخفیفات</span>
        </a>
      </Navbar>
    </Container>
  );
}
