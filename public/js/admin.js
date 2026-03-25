const token = getToken();

function loadUsers() {
    fetch(`${API}/admin/users`, {
        headers: { Authorization: token }
    })
    .then(res => res.json())
    .then(data => {
        let html = "";

        data.forEach(u => {
            html += `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.role}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                        onclick="deleteUser(${u.id})">
                        Delete
                    </button>
                </td>
            </tr>`;
        });

        document.getElementById("users").innerHTML = html;
    });
}

function deleteUser(id) {
    fetch(`${API}/admin/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: token }
    })
    .then(() => loadUsers());
}

loadUsers();