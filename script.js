function searchFunction() {
  const input = document.getElementById('search-input');
  const filter = input.value.toLowerCase();
  const list = document.getElementById('search-list');
  const items = list.getElementsByTagName('li');

  for (let i = 0; i < items.length; i++) {
    const textValue = items[i].textContent || items[i].innerText;
    if (textValue.toLowerCase().indexOf(filter) > -1) {
      items[i].classList.remove('hidden');
    } else {
      items[i].classList.add('hidden');
    }
  }
}
// Toggle between Signup and Login
function toggleForms() {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    
    if (signupForm.style.display === 'none') {
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
    } else {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    }
}

// Save data to LocalStorage
function registerUser() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;

    if (name && email) {
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        alert('Information saved! Welcome');
        window.location.href = 'hightlight.html'; // Change to your landing page
    } else {
        alert('Please fill in both fields.');
    }
}

// Check if user exists
function loginUser() {
    const email = document.getElementById('login-email').value;
    const savedEmail = localStorage.getItem('userEmail');

    if (email === savedEmail) {
        alert('Login successful!');
        window.location.href = 'hightlight.html';
    } else {
        alert('Email not found. Please sign up.');
    }
}
