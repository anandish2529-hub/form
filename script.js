function login() {
    let username = document.getElementById("un").value;
    let password = document.getElementById("pw").value;
    let loginMsg = document.getElementById("ans");

    if (username === "sathyabama" && password === "123445") {
        loginMsg.innerHTML = "Login successful";
        loginMsg.style.color = "green";
    } else {
        loginMsg.innerHTML = "Invalid login";
        loginMsg.style.color = "red";
    }
}

function submitForm() {
    const age = parseInt(document.getElementById('a').value, 10);
    const phone = document.getElementById('pn').value.trim();
    const statusMessage = document.getElementById('reg-ans'); // Targets the bottom element

    statusMessage.style.color = 'blue';
    statusMessage.textContent = 'Checking credentials...';

    setTimeout(() => {
        if (!isNaN(age) && age > 0 && age < 30 && /^\d{10}$/.test(phone)) {
            statusMessage.style.color = 'green';
            statusMessage.textContent = 'Registration successful!';
        } else {
            statusMessage.style.color = 'red';
            statusMessage.textContent = 'Invalid credentials. Please check your age and phone number.';
        }
    }, 3000);
}