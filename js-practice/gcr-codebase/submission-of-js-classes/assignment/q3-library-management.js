"use strict";

class Book {
  constructor(title, author, isbn, isIssued = false) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isIssued = isIssued;
  }

  issueBook() {
    if (this.isIssued) return false;
    this.isIssued = true;
    return true;
  }

  returnBook() {
    this.isIssued = false;
  }
}

const books = [
  new Book("The Hobbit", "J. R. R. Tolkien", "978-0547928227"),
  new Book("Pride and Prejudice", "Jane Austen", "978-0141439518", true),
  new Book("The Alchemist", "Paulo Coelho", "978-0062315007"),
];

function getAvailableBooks() {
  return books.filter((book) => !book.isIssued);
}

function issueBookByISBN(isbn) {
  const book = books.find((entry) => entry.isbn === isbn);
  if (!book) return "No book found with that ISBN.";
  if (!book.issueBook()) return `"${book.title}" is already issued.`;
  return `"${book.title}" has been issued.`;
}

if (typeof document === "undefined") {
  console.log("Available books:", getAvailableBooks().map((book) => book.title));
  console.log(issueBookByISBN("978-0547928227"));
} else {
  const availableBooksList = document.querySelector("#available-books");
  const libraryResult = document.querySelector("#library-result");
  const issueForm = document.querySelector("#issue-book-form");

  function renderAvailableBooks() {
    availableBooksList.replaceChildren();
    getAvailableBooks().forEach((book) => {
      const listItem = document.createElement("li");
      listItem.textContent = `${book.title} by ${book.author} (ISBN: ${book.isbn})`;
      availableBooksList.append(listItem);
    });
  }

  issueForm.addEventListener("submit", (event) => {
    event.preventDefault();
    libraryResult.textContent = issueBookByISBN(document.querySelector("#book-isbn").value.trim());
    renderAvailableBooks();
  });

  renderAvailableBooks();
}
