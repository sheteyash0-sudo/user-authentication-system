function registerUser() {
    let username = document.getElementById('reg-username').value;
    let email = document.getElementById('reg-email').value;
    let password = document.getElementById('reg-password').value;

    if (!username || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({username, email, password});
    localStorage.setItem('users', JSON.stringify(users));

    alert("Registered successfully!");
}

function loginUser() {
    let email = document.getElementById('login-email').value;
    let password = document.getElementById('login-password').value;

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        alert(`Welcome, ${user.username}!`);
    } else {
        alert("Invalid credentials!");
    }
}
