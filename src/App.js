import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";

const root = document.getElementById("root");
const isLoggedIn = localStorage.getItem("token");

if (!isLoggedIn) {
  Login(root);
} else {
  Dashboard(root);
}