import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import bookDetails from "../pages/bookDetails/bookDetails";
import ReadList from "../pages/ReadList/ReadList";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => { 
          return fetch("booksData.json")
          .then(res => res.json())
        },
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component:About
      },
      {
        path: "/readlist",
        loader: () => { 
          return fetch("booksData.json")
          .then(res => res.json())
        },
        Component: ReadList,
      },
      {
        path: "bookDetails/:bookId",
        loader: () => { 
          return fetch("booksData.json")
          .then(res => res.json())
        },
        Component: bookDetails
      }
    ],
  },
]);
