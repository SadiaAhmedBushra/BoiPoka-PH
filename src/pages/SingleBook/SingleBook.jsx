import React from "react";
import Books from "../Books/Books";
import { use } from "react";
import { CiStar } from "react-icons/ci";
import { Link } from "react-router";

const SingleBook = ({ book }) => {
  // const bookData = use(bookPromise);
  console.log(book);

  const {
    bookName,
    bookId,
    author,
    image,
    rating,
    category,
    tags,
    yearOfPublishing,
    publisher,
    totalPages,
  } = book;
  return (
    <Link className="w-full my-10 block" to={`/bookDetails/${book.bookId}`}>
      <div>
        <div className="card bg-base-100 w-full h-[450px] shadow-sm border border-pink-100 p-6 mx:auto">
          <div className="card bg-base-100 w-full h-[450px] shadow-sm  p-6 mx:auto">
            <img
              src={image}
              alt="Shoes"
              className="h-[166px] w-[120px] mx-auto"
            />
          </div>

          <div className="card-body">
            <div className="flex gap-2 mb-2">
              {tags.map((tag) => (
                <button className="border-2 py-1 px-2 border-pink-500 rounded-xl">
                  {tag}
                </button>
              ))}
            </div>
            <h2 className="card-title">
              {bookName}
              <div className="badge badge-secondary">{yearOfPublishing}</div>
            </h2>
            <p>By: {author} </p>
            <div className="border-t-1 border-dashed border-pink-300"></div>

            <div className="card-actions justify-end">
              <div className="badge badge-outline border border-pink-600 bg-pink-300">
                {category}
              </div>
              <div className="badge badge-outline border border-pink-600 bg-pink-300">
                {rating} <CiStar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SingleBook;
