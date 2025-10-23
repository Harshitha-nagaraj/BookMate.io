




var popupoverlay = document.querySelector(".popupoverlay");
var popupbox = document.querySelector(".popup-box");
var addpopupbutton = document.getElementById("add-popup-button");

addpopupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

var cancelpopup = document.getElementById("cancel-popup");
cancelpopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupbox.style.display = "none";
  popupoverlay.style.display = "none"; // hides overlay too
});

var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-author-input");
var bookdescriptioninput = document.getElementById("book-description-input");

addbook.addEventListener("click", function (event) {
  event.preventDefault();

  // Create book container
  var div = document.createElement("div");
  div.setAttribute("class", "book-container");

  div.innerHTML = `
    <h2>${booktitleinput.value}</h2>  
    <h3>${bookauthorinput.value}</h3>
    <p>${bookdescriptioninput.value}</p>
    <button class="delete-btn">Delete</button>
  `;

  // Append book container
  container.append(div);

  // Hide popup
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";

  // Clear inputs
  booktitleinput.value = "";
  bookauthorinput.value = "";
  bookdescriptioninput.value = "";

  // Attach delete functionality
  var deleteBtn = div.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    div.remove();
  });
});
