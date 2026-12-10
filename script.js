// 1. A variable for the project name
const projectName = "Scentora Aura";

// 2. An array with three sections
const sections = ["For Her", "For Him", "Kids"];

// 3. A function that returns a greeting using a name parameter
function greet(name) {
  return "Welcome to " + name + "!";
}

// 4. An if statement with two messages
const itemCount = 12;
if (itemCount >= 10) {
  console.log("Large order: " + itemCount + " items.");
} else {
  console.log("Small order: " + itemCount + " items.");
}

console.log(greet(projectName));
console.log("Sections:", sections);

// Lesson 7: the search box takes visitors to the shop
const searchForm = document.querySelector("#search-form");
if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const term = searchForm.querySelector("input").value.trim();
    window.location.href = "collection.html?c=all&q=" + encodeURIComponent(term);
  });
}

// Lesson 7: contact form with validation and a clear success message
const form = document.querySelector("#contact form");
const formStatus = document.querySelector("#form-message");
if (form && formStatus) {
  form.noValidate = true;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const text = form.elements["message"].value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      formStatus.textContent = "Please enter your name.";
      form.elements["name"].focus();
    } else if (!emailOk) {
      formStatus.textContent = "Please enter a valid email address.";
      form.elements["email"].focus();
    } else if (text.length < 10) {
      formStatus.textContent = "Please write a message of at least 10 characters.";
      form.elements["message"].focus();
    } else {
      formStatus.textContent = "Thank you, " + name + "! We received your enquiry about " +
        form.elements["interest"].value + " and will reply soon.";
      form.reset();
    }
  });
}
