let books = JSON.parse(localStorage.getItem("books")) || [];

// Show books in admin table
function displayBooks() {
  let table = document.getElementById("bookTable");
  table.innerHTML = "";

  books.forEach((b, index) => {
    table.innerHTML += `
      <tr>
        <td>${b.bookNo}</td>
        <td>${b.bookName}</td>
        <td>${b.author}</td>
        <td>${b.edition}</td>
      </tr>
    `;
  });
}

// Add Book Function
function addBook(event) {
  event.preventDefault();

  let bookNo = document.getElementById("bookNo").value;
  let bookName = document.getElementById("bookName").value;
  let author = document.getElementById("authorName").value;
  let edition = document.getElementById("edition").value;

  let newBook = {
    bookNo,
    bookName,
    author,
    edition
  };

  books.push(newBook);

  // ✅ Save in localStorage
  localStorage.setItem("books", JSON.stringify(books));

  alert("✅ Book Added Successfully!");

  displayBooks();
}

// Load books when admin page opens
displayBooks();

