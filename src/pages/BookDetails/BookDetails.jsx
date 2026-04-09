// import React, { use } from "react";
import { useContext } from "react";

import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookProvider";

// const booksPromise = fetch("/booksData.json").then((res) => res.json());

const BookDetails = () => {
  const { bookId: bookParamsId } = useParams();
  //   console.log(bookId, "BookID");
  //   const books = use(booksPromise);

  const books = useLoaderData();
  // console.log(books);

  const expectedBook = books.find(
    (book) => book.bookId === Number(bookParamsId),
  );
  // console.log(expectedBook);

  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

  const { handleMarksAsRead, handleWishlist } = useContext(BookContext);

  return (
    <div className="grid grid-cols-2 bg-base-100 shadow-sm max-w-300 mx-auto my-10">
      <figure className="w-full flex items-center justify-center bg-gray-100 rounded-xl">
        <img src={image} className="h-100" alt="Album" />
      </figure>
      <div className="card-body space-y-3">
        <h2 className="card-title text-2xl">{bookName}</h2>
        <h2 className="card-title">By: {author}</h2>
        <p className="py-2 border-y">{category}</p>
        <p>Review: {review}</p>

        <div className="flex items-center gap-4">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="badge text-green-500 bg-gree-100 font-bold"
            >
              {tag}
            </div>
          ))}
        </div>
        <div className=" border-t space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span>Number of Pages: </span> <span>{totalPages}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span>publisher: </span> <span>{publisher}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span>Publish Time: </span> <span>{yearOfPublishing}</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <button
              onClick={() => handleMarksAsRead(expectedBook)}
              className="btn"
            >
              Mark as Read
            </button>
            <button
              onClick={() => handleWishlist(expectedBook)}
              className="btn btn-primary"
            >
              Add to Whishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
