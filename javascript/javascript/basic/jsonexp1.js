//books
console.log("===hour 2: JSON Practice ===");

let books = {
   { title: "The Great Gatsby",author: "F. Scott Fitzgerald",price: 1099.99}
   {title2: "To Kill a Mockingbird",author2: "Harper Lee",price2: 799.99}
   {title3: "1984",author3: "George Orwell",price3: 899.99}
};
console.log("books titles:",books.map(book=>book.title));
