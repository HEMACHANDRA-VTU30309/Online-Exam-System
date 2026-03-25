const token = getToken();

function createExam() {
    fetch(`${API}/exam/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({ title: title.value })
    })
    .then(res => res.json())
    .then(data => alert(data.msg));
}

function addQuestion() {
    fetch(`${API}/exam/question`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({
            exam_id: exam_id.value,
            question: question.value,
            option1: o1.value,
            option2: o2.value,
            option3: o3.value,
            option4: o4.value,
            correct_answer: correct.value
        })
    })
    .then(res => res.json())
    .then(data => alert(data.msg));
}