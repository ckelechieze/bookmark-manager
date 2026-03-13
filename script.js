//getting references to elements
const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const bookmarkListSection = document.getElementById("bookmark-list-section");
const addBookmarkButton = document.getElementById("add-bookmark-button");
const addBookmarkButtonForm = document.getElementById("add-bookmark-button-form");
const categoryName = document.querySelector(".category-name")
const categoryDropdown = document.getElementById("category-dropdown");
const categoryList = document.getElementById("category-list");
const closeFormButton = document.getElementById("close-form-button");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");
const viewCategoryButton = document.getElementById("view-category-button");
const nameInput = document.getElementById("name");
const urlInput = document.getElementById("url");

function getBookmarks() {
  try {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks'));

    // Ensure it’s actually an array
    if (!Array.isArray(bookmarks)) return [];

    // Filter only valid bookmark objects (must have 'name' and 'url')
    const validBookmarks = bookmarks.filter(
      (b) => b && typeof b === 'object' && 'name' in b && 'url' in b && 'category' in b
    );

    return validBookmarks;
  } catch {
    return [];
  }
}


function displayOrCloseForm() {
  mainSection.classList.toggle("hidden")
  formSection.classList.toggle("hidden")
}

addBookmarkButton.addEventListener("click", () => {
  categoryName.innerText = categoryDropdown.value;
  displayOrCloseForm();
})

closeFormButton.addEventListener("click", () => {
  displayOrCloseForm();
})

addBookmarkButtonForm.addEventListener("click", (e) => {
  e.preventDefault();
 const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
  const newBookmark = {
    name: nameInput.value,
    category: categoryDropdown.value,
    url: urlInput.value
    };

    bookmarks.push(newBookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    nameInput.value = "";
    urlInput.value = "";

    displayOrCloseForm();
})

//function that toggles mainSection and bookmarkListSection "hidden"
function displayOrHideCategory () {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
}

//clicking on viewCategoryButton
viewCategoryButton.addEventListener("click", () => {
  const bookmarks = getBookmarks();
  categoryName.innerText = categoryDropdown.value;
  
  if(!bookmarks.some((bookmark) => bookmark.category === categoryDropdown.value)) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  }
  else{
   categoryList.innerHTML = "";

   bookmarks.forEach((bookmark) => {
    if (bookmark.category === categoryDropdown.value)
     categoryList.innerHTML += `
     <div>
       <input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmark">
       <label for="${bookmark.name}"><a href="${bookmark.url}">${bookmark.name}</a>
       </label>
     </div>`
   })
  }
  
  displayOrHideCategory();
})

//clicking the closeList button
closeListButton.addEventListener("click", () => {
  bookmarkListSection.classList.toggle("hidden");
  mainSection.classList.toggle("hidden");
})

//deleting of a bookmark
function deleteBookmark() {
  const selectedBookmark = document.querySelector('input[name="bookmark"]:checked');

  if (!selectedBookmark) {
    alert("Please select a bookmark");
    return;
  }

  const bookmarkName = selectedBookmark.value;

  const bookmarks = getBookmarks();

  const updatedBookmarks = bookmarks.filter((bookmark) => !(bookmark.name === bookmarkName && bookmark.category === categoryDropdown.value));

  localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

  //update the displayed list
  categoryList.innerHTML = "";

updatedBookmarks.forEach((bookmark) => {
  if (bookmark.category === categoryDropdown.value) {
    categoryList.innerHTML += `
    <div>
      <input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmark">
      <label for="${bookmark.name}">
        <a href="${bookmark.url}" target="_blank">${bookmark.name}</a>
      </label>
    </div>`;
  }
});
}

deleteBookmarkButton.addEventListener("click", () => {
  deleteBookmark();
})