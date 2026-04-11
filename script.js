const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

const signinButton = document.querySelector(".signin-button");

const nameError = document.querySelector(".name-error");
const emailError = document.querySelector(".email-error");
const passwordError = document.querySelector(".password-error");

const emailformat = /^[a-zA-Z0-9]+@gmail.com$/;
const passwordformat = /^\d{6}$/;

signinButton.addEventListener("click", function (event) {
  event.preventDefault();

  let valid = true;

  // name validation
  if (name.value.trim() === "") {
    nameError.style.display = "block";
    valid = false;
  } else {
    nameError.style.display = "none";
  }

  // email validation
  if (email.value.trim() === "" || emailformat.test(email.value) == false) {
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }

  // password validation
  if (
    password.value.trim() === "" ||
    passwordformat.test(password.value) == false
  ) {
    passwordError.style.display = "block";
    valid = false;
  } else {
    passwordError.style.display = "none";
  }

  //   After all validation
  if (valid == true) {
    alert("Account created successfully..!");
    name.value = "";
    email.value = "";
    password.value = "";
  }
});
