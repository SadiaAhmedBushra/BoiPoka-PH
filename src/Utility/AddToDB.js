const getStoredBooks = () => {
  const storedBookSTR = localStorage.getItem("readList");

  if (storedBookSTR) {
    const storedBook = JSON.parse(storedBookSTR);
    return storedBook;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedBooksData = getStoredBooks();

  if (storedBooksData.includes(id)) {
    return;
  } else {
    storedBooksData.push(id);
    localStorage.setItem("readList", JSON.stringify(storedBooksData));
  }
};

const getWishlistedBooks = () => {
  const wishlistedBooksSTR = localStorage.getItem("wishList");

  if (wishlistedBooksSTR) {
    const wishlistedBooks = JSON.parse(wishlistedBooksSTR);
    return wishlistedBooks;
  } else {
    return [];
  }
};

const addToWishlistdDB = (id) => {
  const wishlistedBooksData = getWishlistedBooks();

  if (wishlistedBooksData.includes(id)) {
    return;
  } else {
    wishlistedBooksData.push(id);
    localStorage.setItem("wishList", JSON.stringify(wishlistedBooksData));
  }
};
export { addToStoredDB, addToWishlistdDB, getStoredBooks, getWishlistedBooks };
