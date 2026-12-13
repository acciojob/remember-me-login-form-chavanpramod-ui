//your JS code here. If required.
const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existingBtn = document.getElementById("existing");

const USERNAME_KEY = "username";
const PASSWORD_KEY = "password";

function syncExistingButton() {
  const savedUsername = localStorage.getItem(USERNAME_KEY);
  const savedPassword = localStorage.getItem(PASSWORD_KEY);

  if (savedUsername && savedPassword) {
    existingBtn.style.display = "inline-block";
  } else {
    existingBtn.style.display = "none";
  }
}

syncExistingButton();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value;
  const password = passwordInput.value;

  alert(`Logged in as ${username}`);

  if (checkbox.checked) {
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(PASSWORD_KEY, password);
  } else {
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(PASSWORD_KEY);
  }

  syncExistingButton();
});

existingBtn.addEventListener("click", function () {
  const savedUsername = localStorage.getItem(USERNAME_KEY);
  if (savedUsername) {
    alert(`Logged in as ${savedUsername}`);
  }
});