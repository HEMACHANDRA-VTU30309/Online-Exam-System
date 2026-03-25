function register() {

    fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            role: document.getElementById("role").value
        })
    })
    .then(res => res.json())
    .then(data => {
        
        console.log(data);

        if (data.message) {
            alert("Registered Successfully!");
            window.location = "login.html";
        } else {
            alert(data.msg || "Registration failed");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
}
function login() {
    fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })
    .then(res => res.json())
    .then(data => {

        if (data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            // 🔥 ROLE BASED REDIRECT
            if (data.role === "student") {
                window.location = "student-dashboard.html";
            }
            if (data.role === "teacher") {
                window.location = "teacher-dashboard.html";
            }
            if (data.role === "admin") {
                window.location = "admin-dashboard.html";
            }

        } else {
            showAlert(data.msg, "danger");
        }
    });
}