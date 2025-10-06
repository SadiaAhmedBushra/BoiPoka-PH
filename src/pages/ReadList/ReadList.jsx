import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBooks, getWishlistedBooks } from "../../Utility/AddToDB";
import SingleBook from "../SingleBook/SingleBook";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [sort, setSort] = useState("");

  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    const storedBookData = getStoredBooks();
    const convertedStoreBookData = storedBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertedStoreBookData.includes(book.bookId)
  );
    const wishListData = getWishlistedBooks();
    const convertedWishListData = wishListData.map((id) => parseInt(id));
    const myWishList = data.filter((book) =>
      convertedWishListData.includes(book.bookId)
    );
    console.log(myReadList);
    setReadList(myReadList);
    setWishList(myWishList);

    
  }, []);

  const handleSort = (sortType) => {
    setSort(sortType);

    if (sortType === "Page Numbers") {
      const sortedByPageNumbers = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedByPageNumbers);
    }

    if (sortType === "Ratings") {
      const sortedByRatings = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortedByRatings);
    }
    if (sortType === "Year of Publication") {
      const sortedByYearOfPublication = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortedByYearOfPublication);
    }
  };

  return (
    <div>
      <h1 className="font-bold text-3xl text-center my-2 p-4 bg-[#1313130d]">
        Books
      </h1>
      <div className="flex justify-between ">
        <details className="dropdown mx-auto text-center mb-6 ">
          <summary className="btn bg-pink-500 text-white hover:bg-white hover:text-black hover:border-pink-600">Sort By {sort ? sort : ""}</summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a onClick={() => handleSort("Page Numbers")}>Page Numbers</a>
            </li>
            <li>
              <a onClick={() => handleSort("Ratings")}>Ratings</a>
            </li>
            <li>
              <a onClick={() => handleSort("Year of Publication")}>Year of Publication</a>
            </li>
          </ul>
        </details>
      </div>

      <Tabs classID="border border-pink-300">
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2 className="text-2xl">Number of Books read: {readList.length}</h2>
          {readList.map((b) => (
            <SingleBook key={b.bookId} book={b}></SingleBook>
          ))}
        </TabPanel>
        <TabPanel>
          <h2 className="text-2xl">Number of Wishlisted Books: {wishList.length}</h2>
          {wishList.map((b) => (
            <SingleBook key={b.bookId} book={b}></SingleBook>
          ))}
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
