import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB, addToWishlistdDB } from "../../Utility/AddToDB";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import { ToastContainer, toast } from "react-toastify";

const bookDetails = () => {
  const { bookId } = useParams();
  const bookIdNumber = parseInt(bookId);
  const bookData = useLoaderData();

  const singleBookData = bookData.find((book) => book.bookId === bookIdNumber);

  const { bookName, image, author, category, review, tags, totalPages, rating, publisher, yearOfPublishing  } = singleBookData;

  const MySwal = withReactContent(Swal);
  const handleMarkedAsRead = (bookId) => {
    //     MySwal.fire({
    //   icon: "error",
    //   title: "Oops...",
    //   text: "This book already exists in your Read List!",
    // });

    toast("This book already exists in your Read List!");

    addToStoredDB(bookId);
  };

  const handleAddToWishList = (bookId) => {
    MySwal.fire({
      icon: "error",
      title: "Oops...",
      text: "This book already exists in your WishList!",
    });

    addToWishlistdDB(bookId);
  };
  return (
    <div className="w-11/12 flex flex-col lg:flex-row lg:justify-around items-center mx-auto my-20 gap-10">
      <img src={image} alt="" className="w-80 h-100 lg:w-100 lg:h-150 bg-gray-100 p-16" />

      <div className="flex flex-col gap-4">
        <h2 className="text-4xl font-bold">{bookName}</h2>
        <p>By: {author}</p>
        <div className="border-t-1 border-dashed border-pink-300"></div>

        <p>{category}</p>
        <div className="border-t-1 border-dashed border-pink-300"></div>

        <p>
          <span className="font-bold">Review: </span>
          <span className="text-[#131313B3]">{review}</span>
        </p>

        <div>
          <span className="font-bold">Tag: </span>
          {tags.map((tag) => (
            <button className="border-2 px-2 border-pink-500 bg-pink-300 rounded-3xl mx-2">
              {tag}
            </button>
          ))}
        </div>
        <div className="border-t-1 border-dashed border-pink-300"></div>

          <p>
            <span className="text-[#131313B3]">Number of Pages: </span>
          <span className="font-bold">{totalPages}</span>
        </p>

        <p>
          <span className="text-[#131313B3]">Publisher: </span>
          <span className="font-bold">{publisher}</span>
        </p>

        <p>
          <span className="text-[#131313B3]">Year of Publishing: </span>
          <span className="font-bold">{yearOfPublishing}</span>
        </p>

        <p>
          <span className="text-[#131313B3]">Rating: </span>
          <span className="font-bold">{rating}</span>
        </p>

        <button
          onClick={() => handleMarkedAsRead(bookId)}
          className="btn btn-dash btn-accent m-2"
        >
          Mark As Read
        </button>
        <button
          onClick={() => handleAddToWishList(bookId)}
          className="btn btn-dash btn-info m-2"
        >
          Add to Wishlist
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default bookDetails;
