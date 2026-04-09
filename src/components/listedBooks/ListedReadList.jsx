import React, { useContext, useEffect, useState } from "react";
import BookCard from "../ui/BookCard";
import { BookContext } from "../../context/BookProvider";

const ListedReadList = ({ sortingType }) => {
  const { storeBooks } = useContext(BookContext);
  const [filteredReadList, setFilteredReadList] = useState(storeBooks);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "pages") {
        const sortedData = [...storeBooks].sort(
          (a, b) => a.totalPages - b.totalPages,
        );

        setFilteredReadList(sortedData);
      } else if (sortingType === "rating") {
        const sortedData = [...storeBooks].sort((a, b) => a.rating - b.rating);
        console.log(sortedData);
        setFilteredReadList(sortedData);
      }
    }
  }, [sortingType, storeBooks]);

  if (filteredReadList.length === 0) {
    return (
      <div className="h-[50vh] bg-gray-100 flex items-center justify-center">
        <h2 className="font-bold text-3xl">No Read List Data Found</h2>
      </div>
    );
  }
  return (
    <div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReadList.map((book, ind) => (
          <BookCard key={ind} book={book}></BookCard>
        ))}
      </div>
    </div>
  );
};

export default ListedReadList;
