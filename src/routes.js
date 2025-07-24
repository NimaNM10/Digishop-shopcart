import Home from "./Pages/home/Home";
import AddProduct from "./Pages/addproduct/addProduct";
import Comments from "./Pages/comments/comments";
import UserList from "./Pages/User/UserList";
import NewUser from "./Pages/NewUser/NewUser";
import Products from "./Pages/Products/Products";
import Product from "./Pages/product/product";
import UseApiInserting from "./components/updateData";

let routes = [
  { path: "/", element: <Home /> },
  { path: "/home", element: <Home /> },
  { path: "/addProduct", element: <AddProduct /> },
  { path: "/comments", element: <Comments /> },
  { path: "/userlist", element: <UserList /> },
  { path: "/newuser", element: <Home /> },
  { path: "/discounts", element: <Home /> },
  { path: "/product/*", element: <Product /> },
];

export default routes;
