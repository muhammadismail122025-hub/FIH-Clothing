const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.add('active');
  });
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
  })
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    
    if (user === "admin" && pass === "1234") {
        alert("Login Successful! Welcome to FIH Clothing.");
        window.location.href = "index.html"; 
    } else {
        alert("Wrong Credentials! Please try again.");
        
        document.getElementById('password').value = "";
    }
});