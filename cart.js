// ================= STUDENT DETAILS =================
let regNo = localStorage.getItem("studentReg");
let studentName = localStorage.getItem("studentName");

// Show automatically on cart page
document.getElementById("showReg").innerText = regNo;
document.getElementById("showName").innerText = studentName;

// ================= CART BOOKS =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartTable = document.getElementById("cartTable");

function displayCart() {

  cartTable.innerHTML = "";

  if (cart.length === 0) {
    cartTable.innerHTML = `<tr><td colspan="3">Cart is Empty</td></tr>`;
    return;
  }

  cart.forEach(book => {
    cartTable.innerHTML += `
      <tr>
        <td>${book.bookName}</td>
        <td>${book.authorName}</td>
        <td>${book.edition}</td>
      </tr>
    `;
  });
}

// ================= ISSUE BOOKS =================
function issueBooks() {

  if (cart.length === 0) {
    alert("❌ Cart is empty!");
    return;
  }

  let issuedBooks = JSON.parse(localStorage.getItem("issuedBooks")) || [];

  // Add each cart book into issued list
  cart.forEach(book => {
    issuedBooks.push({
      regNo: regNo,
      studentName: studentName,
      bookName: book.bookName,
      bookNo: book.bookNo,
      authorName: book.authorName,
      edition: book.edition,
      issueDate: new Date().toLocaleDateString()
    });
  });

  localStorage.setItem("issuedBooks", JSON.stringify(issuedBooks));

  // Clear cart after issuing
  localStorage.removeItem("cart");

  alert("✅ Books Issued Successfully!");

  window.location.href = "student.html";
}

// ================= BACK + LOGOUT =================
function goBack() {
  window.location.href = "student.html";
}

function logout() {
  window.location.href = "login.html";
}

// Run
displayCart();
