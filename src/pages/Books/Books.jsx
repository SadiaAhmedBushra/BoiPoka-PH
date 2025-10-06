import React, { Suspense, use, useEffect, useState } from "react";
import SingleBook from "../SingleBook/SingleBook";

const Books = ({ data }) => {
  const [AllBooks, setAllBooks] = React.useState([]);

  // useEffect(() => {
  //     fetch("booksData.json")
  //     .then(res => res.json())
  //     // .then(data => setAllBooks(data.works))
  //     .then(data => {
  //         console.log(data)
  // })
  // }, [])

  // const bookPromise = fetch("booksData.json")
  //     .then(res => res.json())

  return (
    <div className="w-10/12 mx-auto">
      <h2 className="text-3xl text-center font-bold">Books</h2>
      {/* <Suspense fallback={<div>Loading...</div>}>
        <SingleBook bookPromise={bookPromise}></SingleBook>
        </Suspense> */}
      <Suspense fallback={<div>Loading...</div>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-5 justify-items-center">
          {data.map((book) => (
            <SingleBook key={book.bookId} book={book}></SingleBook>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
