// ================= BOOKS =================
let books = JSON.parse(localStorage.getItem("books")) || [];

// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ✅ Update Cart Count
function updateCartCount() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];

  let cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.innerText = cart.length;
  }
}

// ✅ Display Books
function displayStudentBooks() {
  let table = document.getElementById("studentBookTable");
  if (!table) return;

  table.innerHTML = "";

  if (books.length === 0) {
    table.innerHTML = `<tr><td colspan="4">No books available</td></tr>`;
    return;
  }

  books.forEach((book) => {
    table.innerHTML += `
      <tr>
        <td>${book.bookName}</td>
        <td>${book.authorName}</td>
        <td>${book.edition}</td>
        <td>
          <button onclick="addToCart('${book.bookName}')">
            ➕ Add to Cart
          </button>
        </td>
      </tr>
    `;
  });
}

// ✅ Add To Cart Function (FIXED)
function addToCart(bookName) {

  // Reload cart every time
  cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Find selected book
  let selectedBook = books.find(b => b.bookName === bookName);

  // Add book
  cart.push(selectedBook);

  // Save back
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update notification count
  updateCartCount();

  alert("✅ Book Added to Cart!");
}

// ✅ Open Cart Page
function openCartPage() {
  window.location.href = "cart.html";
}

// ✅ Logout
function logout() {
  window.location.href = "login.html";
}

// ================= RUN PAGE LOAD =================
displayStudentBooks();
updateCartCount();
