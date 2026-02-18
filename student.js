let books = JSON.parse(localStorage.getItem("books")) || [];

function displayStudentBooks() {
  let table = document.getElementById("studentBookTable");
  table.innerHTML = "";

  books.forEach((b) => {
    table.innerHTML += `
      <tr>
        <td>${b.bookName}</td>
        <td>${b.author}</td>
        <td>${b.edition}</td>
        <td><button>Add to Cart</button></td>
      </tr>
    `;
  });
}

// Load books when student page opens
displayStudentBooks();
