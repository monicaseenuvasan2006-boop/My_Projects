document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("addCourseForm").addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form submission

        const courseName = document.getElementById("courseName").value;
        const courseDescription = document.getElementById("courseDescription").value;

        fetch("http://localhost:3000/add-course", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: courseName,
                description: courseDescription
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert("Course added successfully!");
        })
        .catch(error => console.error("Error:", error));
    });
});