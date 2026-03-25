const API = "http://localhost:3000/api";

function getToken() {
    return localStorage.getItem("token");
}

function logout() {
    localStorage.clear();
    window.location = "login.html";
}

function showAlert(msg, type="success") {
    const alertBox = document.getElementById("alertBox");
    alertBox.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show">
            ${msg}
            <button class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}