
// ==========================================
// PAWSOME - ACCOUNT MANAGEMENT
// ==========================================

let users = JSON.parse(localStorage.getItem("pawsomeUsers")) || [];
let currentUser = JSON.parse(localStorage.getItem("pawsomeCurrentUser")) || null;


// SAVE USERS
function saveUsers() {
    localStorage.setItem("pawsomeUsers", JSON.stringify(users));
}


// SAVE CURRENT USER
function saveCurrentUser() {
    localStorage.setItem(
        "pawsomeCurrentUser",
        JSON.stringify(currentUser)
    );
}


// ==========================================
// LOGIN AND SIGN UP
// ==========================================

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const authTitle = document.getElementById("authTitle");
const authMessage = document.getElementById("authMessage");


// SHOW SIGN UP
document.getElementById("showSignup").addEventListener("click", function(event) {

    event.preventDefault();

    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");

    authTitle.textContent = "Create Your Account";
    authMessage.textContent = "";

});


// SHOW LOGIN
document.getElementById("showLogin").addEventListener("click", function(event) {

    event.preventDefault();

    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    authTitle.textContent = "Login to Your Account";
    authMessage.textContent = "";

});


// ==========================================
// SIGN UP
// ==========================================

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const phone = document.getElementById("signupPhone").value.trim();
    const password = document.getElementById("signupPassword").value;

    const existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    const newUser = {
        id: "USER-" + Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password
    };

    users.push(newUser);

    saveUsers();

    alert("Account created successfully! Please log in.");

    signupForm.reset();

    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    authTitle.textContent = "Login to Your Account";
    authMessage.textContent = "";

});


// ==========================================
// LOGIN
// ==========================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (!user) {

        authMessage.textContent = "Incorrect email or password.";
        return;

    }

    currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
    };

    saveCurrentUser();

    alert("Welcome to PAWSOME, " + currentUser.name + "!");

    window.location.href = "dashboard.html";

});


// ==========================================
// NAVIGATION
// ==========================================

document.getElementById("accountLink").addEventListener("click", function() {

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    authTitle.textContent = "Login to Your Account";
    authMessage.textContent = "";

});


document.getElementById("signupNav").addEventListener("click", function() {

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    authTitle.textContent = "Create Your Account";
    authMessage.textContent = "";

});
