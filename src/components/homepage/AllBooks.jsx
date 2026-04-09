import React, { use } from "react";

import BookCard from "../ui/BookCard";

const booksPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromise);
  // console.log(books);
  return (
    <div className="max-w-300 mx-auto">
      <h2 className="font-bold text-3xl text-center mb-7">Books</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((book) => {
          return <BookCard key={book.bookId} book={book}></BookCard>;
        })}
      </div>
    </div>
  );
};

export default AllBooks;
