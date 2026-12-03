const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
  container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
  container.classList.remove("right-panel-active");
});

const storageKey = 'blogNestUsers';
const storedUsers = JSON.parse(localStorage.getItem(storageKey) || 'null');
const data = storedUsers ?? [
  {
    name: "harsh",
    email: "Harsh@gmail.com",
    password: "Password123"
  }
];

if (!Array.isArray(data)) {
  throw new Error('Saved user data is invalid.');
}


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const signUpForm = document.querySelector('.sign-up-container form');
const emailInput = signUpForm.querySelector('input[placeholder="Email"]');
const passwordInput = signUpForm.querySelector('input[placeholder="Password"]');
const nameInput = signUpForm.querySelector('input[placeholder="Name"]');


const emailError = document.createElement('div');
emailError.style.color = "red";
emailError.style.fontSize = "0.9rem";
emailError.style.marginTop = "5px";
emailInput.parentElement.appendChild(emailError);

const passwordError = document.createElement('div');
passwordError.style.color = "red";
passwordError.style.fontSize = "0.9rem";
passwordError.style.marginTop = "5px";
passwordInput.parentElement.appendChild(passwordError);


emailInput.addEventListener('input', () => {
  const email = emailInput.value.trim().toLowerCase();

  if (!emailRegex.test(email)) {
    emailError.textContent = 'Enter a valid email address.';
  } else {
    emailError.textContent = ''; 
  }
});


passwordInput.addEventListener('input', () => {
  const password = passwordInput.value.trim();

  if (!passwordRegex.test(password)) {
    passwordError.textContent = 'Password must be at least 8 characters long, with one uppercase letter, one lowercase letter, and one number.';
  } else {
    passwordError.textContent = ''; 
  }
});


signUpForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();


  if (!emailRegex.test(email)) {
    emailError.textContent = 'Please enter a valid email address.';
    return;
  }

  if (!passwordRegex.test(password)) {
    passwordError.textContent = 'Please fix the password validation errors above.';
    return;
  }

  const userExists = data.some(user => user.email.toLowerCase() === email);
  
  if (userExists) {
    alert('User already exists. Please sign in.');
  } else {
    data.push({ name, email, password });
    localStorage.setItem(storageKey, JSON.stringify(data));
    alert('Registration successful! Please sign in.');
    container.classList.remove("right-panel-active");
  }
});

const signInForm = document.querySelector('.sign-in-container form');
const signInEmailInput = signInForm.querySelector('input[placeholder="Email"]');
const signInPasswordInput = signInForm.querySelector('input[placeholder="Password"]');


const signInEmailError = document.createElement('div');
signInEmailError.style.color = "red";
signInEmailError.style.fontSize = "0.9rem";
signInEmailError.style.marginTop = "5px";
signInEmailInput.parentElement.appendChild(signInEmailError);

const signInPasswordError = document.createElement('div');
signInPasswordError.style.color = "red";
signInPasswordError.style.fontSize = "0.9rem";
signInPasswordError.style.marginTop = "5px";
signInPasswordInput.parentElement.appendChild(signInPasswordError);


signInEmailInput.addEventListener('input', () => {
  const email = signInEmailInput.value.trim().toLowerCase();

  if (!emailRegex.test(email)) {
    signInEmailError.textContent = 'Enter a valid email address.';
  } else {
    signInEmailError.textContent = ''; 
  }
});


signInPasswordInput.addEventListener('input', () => {
  const password = signInPasswordInput.value.trim();

  if (!passwordRegex.test(password)) {
    signInPasswordError.textContent = 'Password must be at least 8 characters long, with one uppercase letter, one lowercase letter, and one number.';
  } else {
    signInPasswordError.textContent = ''; 
  }
});


signInForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = signInEmailInput.value.trim().toLowerCase();
  const password = signInPasswordInput.value.trim();


  if (!emailRegex.test(email)) {
    signInEmailError.textContent = 'Please enter a valid email address.';
    return;
  }

  if (!passwordRegex.test(password)) {
    signInPasswordError.textContent = 'Please fix the password validation errors above.';
    return;
  }

  const user = data.find(user => user.email.toLowerCase() === email && user.password === password);
  
  if (user) {
    alert(`Welcome back, ${user.name}!`);
    window.location.href = 'afterlogin.html';
  } else {
    alert('Invalid email or password.');
  }
});
