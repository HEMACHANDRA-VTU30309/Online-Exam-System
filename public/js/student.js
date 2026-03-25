document.addEventListener("DOMContentLoaded", () => {

const token = getToken();

if (!token) {
    alert("Please login first");
    window.location = "login.html";
    return;
}

// LOAD EXAMS
fetch(`${API}/exam`, {
    headers: { Authorization: token }
})
.then(res => res.json())
.then(data => {

    if (!data || data.length === 0) {
        document.getElementById("examList").innerHTML =
            "<p>No exams available</p>";
        return;
    }

    let html = "";

    data.forEach(e => {
        html += `
        <div class="col-md-4 mb-3">
            <div class="card p-3 shadow">
                <h5>${e.title}</h5>
                <button class="btn btn-success"
                    onclick="startExam(${e.id})">
                    Start Exam
                </button>
            </div>
        </div>`;
    });

    document.getElementById("examList").innerHTML = html;

})
.catch(err => {
    console.error(err);
    alert("Error loading exams");
});

// LOAD RESULTS
fetch(`${API}/result`, {
    headers: { Authorization: token }
})
.then(res => res.json())
.then(data => {

    let html = "";

    data.forEach(r => {
        html += `<li>Exam ${r.exam_id} - Score: ${r.score}</li>`;
    });

    document.getElementById("results").innerHTML = html;

})
.catch(err => console.error(err));

});

// START EXAM
function startExam(id) {
    localStorage.setItem("exam_id", id);
    window.location = "exam.html";
}