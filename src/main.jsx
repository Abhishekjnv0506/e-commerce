// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from "./components/pages/Home";
import Cart from "./components/pages/Cart";
import MainLayout from "./components/pages/MainLayout";
import { Provider } from "react-redux";
import { store } from "./components/redux/store";
// import App from './App.jsx'

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={"/"} element={<Home />} />
          <Route path={"/cart"} element={<Cart />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </Provider>,
);
