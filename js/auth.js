/* =========================================================
   AUTH: simple localStorage-backed register/login
   ========================================================= */
const USERS_KEY = "techstore_users";

function getUsers(){
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}
function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function setCurrentUser(user){
  localStorage.setItem("techstore_current_user", JSON.stringify(user));
}
function getCurrentUser(){
  return JSON.parse(localStorage.getItem("techstore_current_user") || "null");
}

/* ---------------- Register form ---------------- */
const registerForm = document.getElementById("registerForm");
if (registerForm){
  registerForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const errorBox = document.getElementById("regError");

    errorBox.classList.add("d-none");

    if (password !== confirmPassword){
      errorBox.textContent = "Passwords do not match. Please try again.";
      errorBox.classList.remove("d-none");
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email === email)){
      errorBox.textContent = "An account with this email already exists. Please login instead.";
      errorBox.classList.remove("d-none");
      return;
    }

    users.push({ name, password, phone, email });
    saveUsers(users);

    // If the user arrived here from the login page (via "Register Now"),
    // send them back to login to fill their data in.
    const fromLogin = sessionStorage.getItem("came_from_login");
    if (fromLogin){
      sessionStorage.removeItem("came_from_login");
      window.location.href = "login.html?justRegistered=1";
    } else {
      setCurrentUser({ name, email });
      window.location.href = "index.html";
    }
  });
}

const goLoginBtn = document.getElementById("goLoginBtn");
if (goLoginBtn){
  goLoginBtn.addEventListener("click", () => window.location.href = "login.html");
}

/* ---------------- Login form ---------------- */
const loginForm = document.getElementById("loginForm");
if (loginForm){
  const params = new URLSearchParams(window.location.search);
  if (params.get("justRegistered")){
    const note = document.getElementById("loginInfo");
    if (note){
      note.textContent = "Registration complete! Please log in with your new account.";
      note.classList.remove("d-none");
    }
  }

  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("loginName").value.trim();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const warning = document.getElementById("loginWarning");
    warning.classList.add("d-none");

    const users = getUsers();
    const match = users.find(u => u.email === email && u.password === password && u.name.toLowerCase() === name.toLowerCase());

    if (match){
      setCurrentUser({ name: match.name, email: match.email });
      window.location.href = "index.html";
    } else {
      warning.textContent = "You have not registered with this email before.";
      warning.classList.remove("d-none");
    }
  });
}

const registerNowBtn = document.getElementById("registerNowBtn");
if (registerNowBtn){
  registerNowBtn.addEventListener("click", () => {
    sessionStorage.setItem("came_from_login", "1");
    window.location.href = "register.html";
  });
}
