import React from "react";

import bookImage from '../../assets/books.jpg'

const Banner = () => {
  return (
    <div className="flex flex-col justify-between gap-10 lg:flex-row lg:justify-around lg:items-center p-16 bg-[#1313130d] my-10 rounded-lg">       
        <div>
            <h1 className="text-2xl lg:text-6xl mb-6">Books to Freshen Up Your Bookshelf</h1>
            <button className="btn bg-pink-500 text-white hover:bg-white hover:text-black hover:border-pink-600">View The List</button>
        </div>

        <div className="max-w-sm">
            <img src={bookImage} alt="" className=" w-full mx:auto rounded-3xl"/>
        </div>
    </div>
    );
};

export default Banner;