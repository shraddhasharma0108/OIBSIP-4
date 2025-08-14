let isLogin = true;

// Elements
const formTitle = document.getElementById('form-title');
const toggleText = document.getElementById('toggle-form');
const switchToRegister = document.getElementById('switchToRegister');
const submitBtn = document.getElementById('submitBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const authBox = document.getElementById('auth-box');
const securedPage = document.getElementById('secured-page');
const userEmailText = document.getElementById('user-email');
const logoutBtn = document.getElementById('logoutBtn');

// Switch between Login/Register
switchToRegister.addEventListener('click', () => {
  isLogin = !isLogin;
  formTitle.textContent = isLogin ? 'Login' : 'Register';
  submitBtn.textContent = isLogin ? 'Login' : 'Register';
  toggleText.innerHTML = isLogin
    ? `Don't have an account? <span id="switchToRegister">Register</span>`
    : `Already have an account? <span id="switchToRegister">Login</span>`;
  document.getElementById('switchToRegister').addEventListener('click', switchToRegister.click);
});

// Register/Login Handler
submitBtn.addEventListener('click', () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    alert('Please fill in all fields.');
    return;
  }

  if (isLogin) {
    // Login
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
      alert('Invalid credentials!');
      return;
    }

    showSecuredPage(storedUser.email);
  } else {
    // Register
    const user = {
      email: email,
      password: password
    };
    localStorage.setItem('user', JSON.stringify(user));
    alert('Registration successful! You can now log in.');
    switchToRegister.click();
  }
});

// Show secured page
function showSecuredPage(email) {
  authBox.classList.add('hidden');
  securedPage.classList.remove('hidden');
  userEmailText.textContent = `Logged in as: ${email}`;
}

// Logout
logoutBtn.addEventListener('click', () => {
  securedPage.classList.add('hidden');
  authBox.classList.remove('hidden');
  emailInput.value = '';
  passwordInput.value = '';
});
