const LOGIN_KEY = 'loggedInUser';

function checkSessionAndDisplayUser() {
  const userEmail = localStorage.getItem(LOGIN_KEY);

  if (!userEmail) {
    // User is not logged in or authenticated.
    console.log('Session not found. Redirecting to login page');
    window.location.href = '../index.html';
    return;
  }

  // IF user is authenticated or logged in
  console.log('Session found for user', userEmail);
  document.getElementById('userEmailDisplay').innerText = userEmail;
}

function logout() {
  console.log('Logging out user:', localStorage.getItem(LOGIN_KEY));
  localStorage.removeItem(LOGIN_KEY);
  window.location.href = '../index.html';
}

document.addEventListener('DOMContentLoaded', checkSessionAndDisplayUser);
