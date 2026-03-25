let answers = {};
let violations = 0;
let time = 60;

// TIMER
setInterval(() => {
    time--;
    document.getElementById("timer").innerText = "Time: " + time;

    if (time <= 0) submitExam();
}, 1000);

// ANTI CHEAT
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        violations++;
        alert("Tab switch detected!");

        if (violations >= 3) {
            alert("Exam Auto Submitted!");
            submitExam();
        }
    }
});

document.oncontextmenu = () => false;
document.oncopy = () => false;

const exam_id = localStorage.getItem("exam_id");

fetch(`${API}/exam/${exam_id}`, {
    headers: { Authorization: getToken() }
})
.then(res => res.json())
.then(data => {
    let html = "";

    data.forEach(q => {
        html += `
        <div class="exam-box mb-3">
            <p><b>${q.question}</b></p>

            ${[1,2,3,4].map(i => `
                <div>
                    <input type="radio" name="${q.id}"
                        onclick="save(${q.id},${i})">
                    ${q["option"+i]}
                </div>
            `).join("")}
        </div>`;
    });

    document.getElementById("questions").innerHTML = html;
});

function save(qid, ans) {
    answers[qid] = ans;
}

function submitExam() {
    fetch(`${API}/result/submit`, {
        method: "POST",
        headers: {
            "Content-Type":"application/json",
            Authorization: getToken()
        },
        body: JSON.stringify({ exam_id, answers })
    })
    .then(res => res.json())
    .then(data => {
        alert("Score: " + data.score);
        window.location = "dashboard.html";
    });
}