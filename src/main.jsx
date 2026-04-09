import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { router } from "./routes/Route.jsx";
import { RouterProvider } from "react-router";
import BookProvider from "./context/BookProvider.jsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookProvider>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer />
    </BookProvider>
  </StrictMode>,
);
