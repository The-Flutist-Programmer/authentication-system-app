// DOM Element Selectors
const loginForm = document.querySelector('.form-inner form.login');
const signupForm = document.querySelector('.form-inner form.signup');
const signupBtn = document.querySelector('label.signup');
const loginBtn = document.querySelector('label.login');
const signupLink = document.querySelector('.signup-link a');

// Forgot Password Selectors (NEW)
const forgotPasswordLink = document.querySelector('.pass-link a');
const forgotPasswordModal = document.querySelector('.forgot-password-modal');
const closeModalBtn = document.querySelector('.close-modal-btn');
const forgotPasswordForm = document.getElementById('forgot-password-form');
const forgotMessage = document.getElementById('forgot-message');

const LOGIN_KEY = 'loggedInUser';
const USERS_KEY = 'registeredUsers';

// Get registered Users
function getRegisteredUsers() {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Validate Emails
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Set Error on validation
function setError(inputElementId, message) {
  const errorElement = document.getElementById(inputElementId + '-error');
  errorElement.textContent = message;
  // Add a visual error class to the input field's parent
  document.getElementById(inputElementId).style.borderColor = message
    ? '#ff4d4d'
    : 'var(--border-color)';
}

document.querySelectorAll('.toggle-password').forEach((icon) => {
  icon.addEventListener('click', function () {
    const targetId = this.getAttribute('data-target');
    const passwordInput = document.getElementById(targetId);

    // Toggle the type attribute
    const type =
      passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle the eye icon
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
  });
});

signupBtn.onclick = () => {
  loginForm.style.marginLeft = '-50%';
};

loginBtn.onclick = () => {
  loginForm.style.marginLeft = '0%';
};

signupLink.onclick = (e) => {
  e.preventDefault();
  // Clear any login errors when switching to signup
  setError('login-email', '');
  setError('login-password', '');

  document.getElementById('signup').checked = true;
  signupBtn.click();
  return false;
};

forgotPasswordLink.addEventListener('click', function (e) {
  e.preventDefault();
  forgotPasswordModal.classList.add('active');
  forgotMessage.textContent = '';
  document.getElementById('forgot-email').value = '';
  setError('forgot-email', '');
});

closeModalBtn.addEventListener('click', function () {
  forgotPasswordModal.classList.remove('active');
});

forgotPasswordModal.addEventListener('click', function (e) {
  if (e.target === forgotPasswordModal) {
    forgotPasswordModal.classList.remove('active');
  }
});

signupForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const emailInput = document.getElementById('signup-email');
  const passwordInput = document.getElementById('signup-password');
  const confirmInput = document.getElementById('signup-confirm-password');

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmInput.value;

  let isValid = true;

  setError('signup-email', '');
  setError('signup-password', '');
  setError('signup-confirm-password', '');

  // Validate Email
  if (!isValidEmail(email)) {
    setError('signup-email', 'Invalid email format');
    isValid = false;
  }

  // Validate Password Length
  if (password.length < 6) {
    setError('signup-password', 'Password must be at least 6 characters');
    isValid = false;
  }

  // Validate Password Match
  if (password !== confirmPassword) {
    setError('signup-confirm-password', 'Passwords do not match.');
    isValid = false;
  }

  if (!isValid) return; // Stop if any validation failed

  // Check if user exists
  const users = getRegisteredUsers();
  if (users.some((user) => user.email === email)) {
    setError('signup-email', 'This email is already registered"');
    return;
  }

  // Successful Signup
  users.push({ email, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  alert('Signup Successful! Please log in.');

  // FOrm Clearing (/)
  emailInput.value = '';
  passwordInput.value = '';
  confirmInput.value = '';

  // Switch to the login form
  document.getElementById('login').checked = true;
  loginBtn.click();
});

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Clear previous errors
  setError('login-email', '');
  setError('login-password', '');

  if (!isValidEmail(email)) {
    setError('login-email', 'Invalid email format.');
    return;
  }

  const users = getRegisteredUsers();
  const user = users.find(
    (user) => user.email === email && user.password === password
  );

  if (user) {
    // Successful Login
    localStorage.setItem(LOGIN_KEY, email);
    alert('Login Successful! Redirecting...');
    window.location.href = './dashboard/dashboard.html';
  } else {
    // Generic failure message for security
    setError('login-password', 'Invalid email or password');
  }
});

forgotPasswordForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const emailInput = document.getElementById('forgot-email');
  const email = emailInput.value.trim();

  // Clear previous errors
  setError('forgot-email', '');
  forgotMessage.textContent = '';

  // Validate Email Format
  if (!isValidEmail(email)) {
    setError('forgot-email', 'Invalid email format');
    return;
  }

  // Check if user exists in Local Storage
  const users = getRegisteredUsers();
  const userExists = users.some((user) => user.email === email);

  if (userExists) {
    // Simulation of Sucess
    forgotMessage.style.color = 'green';
    forgotMessage.textContent = `Password reset link sent to ${email}. Check your email!`;
  } else {
    // Simulation of failure
    forgotMessage.style.color = '#ff4d4d';
    forgotMessage.textContent = `Error: User with email ${email} is not registered.`;
  }
});
