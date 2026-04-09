import React, { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addReadListLocalDB,
  getAllReadListFromLocalDB,
} from "../utils/localDB";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [storeBooks, setStoreBooks] = useState(() =>
    getAllReadListFromLocalDB(),
  );
  const [wishlist, setWishList] = useState([]);

  // useEffect(() => {
  //   const getReadListFormLocalDB = getAllReadListFromLocalDB();
  //   console.log(getReadListFormLocalDB);
  //   setStoreBooks(getReadListFormLocalDB);
  // }, []);

  const handleMarksAsRead = (currentBook) => {
    // Step 1: Store book id or store book object
    // Step 2: Where to Store
    // Step 3: Array or collection
    // Step 4: Is the Book already exist then show a alert or toast
    // If not then add the book array or collection

    addReadListLocalDB(currentBook);

    const isExistBook = storeBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistBook) {
      toast.error("The Book is already Exist");
    } else {
      setStoreBooks([...storeBooks, currentBook]);
      toast.success(`${currentBook.bookName} is Added to Read List`);
    }

    console.log(currentBook, storeBooks, "book");
  };

  const handleWishlist = (currentBook) => {
    // Step 1: Store book id or store book object
    // Step 2: Where to Store
    // Step 3: Array or collection
    // Step 4: Is the Book already exist then show a alert or toast
    // If not then add the book array or collection

    const isExistInReadList = storeBooks.find(
      (book) => book.bookId === currentBook.bookId,
    );

    if (isExistInReadList) {
      toast.error("This Book alreday in Read List");
      return;
    }

    const isExistBook = wishlist.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistBook) {
      toast.error("The Book is already Exist");
    } else {
      setWishList([...wishlist, currentBook]);
      toast.success(`${currentBook.bookName} is Added to Wish List`);
    }

    console.log(currentBook, storeBooks, "book");
  };
  const data = {
    storeBooks,
    setStoreBooks,
    handleMarksAsRead,
    wishlist,
    setWishList,
    handleWishlist,
  };
  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
