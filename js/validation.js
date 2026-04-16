//validation.js
// LOGIN VALIDATION
// =========================
function validateLogin() {
  let email = document.querySelector("#loginEmail").value;
  let password = document.querySelector("#loginPassword").value;

  if (email === "" || password === "") {
    alert("Please fill all fields");
    return false;
  }

  if (!email.includes("@")) {
    alert("Invalid email format");
    return false;
  }

  alert("Login successful!");
  return true;
}


// =========================
// REGISTRATION VALIDATION
// =========================
function validateRegister() {
  let name = document.querySelector("#name").value;
  let email = document.querySelector("#email").value;
  let password = document.querySelector("#password").value;

  if (name.length < 2) {
    alert("Name too short");
    return false;
  }

  if (!email.includes("@")) {
    alert("Invalid email");
    return false;
  }

  if (password.length < 6) {
    alert("Password too weak");
    return false;
  }

  alert("Account created!");
  return true;
}