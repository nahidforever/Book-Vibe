const getAllReadListFromLocalDB = () => {
  const allReadList = localStorage.getItem("readlist");
  console.log(allReadList);
  if (allReadList) return JSON.parse(allReadList);
  return [];
};

const addReadListLocalDB = (book) => {
  const allBooks = getAllReadListFromLocalDB();
  const isAlreadyExist = allBooks.find((bk) => bk.bookId === book.bookId);
  if (!isAlreadyExist) {
    allBooks.push(book);
    localStorage.setItem("readlist", JSON.stringify(allBooks));
  }
};

export { getAllReadListFromLocalDB, addReadListLocalDB };
