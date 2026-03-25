async function loadDashboard() {
    try {
        const res = await fetch("http://localhost:3000/api/dashboard");
        const data = await res.json();

        document.getElementById("totalExams").innerText = data.totalExams;
        document.getElementById("totalStudents").innerText = data.totalStudents;
        document.getElementById("totalResults").innerText = data.totalResults;

    } catch (err) {
        console.error("Error loading dashboard:", err);
    }
}

loadDashboard();